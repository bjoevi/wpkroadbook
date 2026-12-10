-- Persönliche Zugänge zu gemeinsamen Planungen (Dezember 2026) – setzt update-rollen.sql voraus.
-- Jede eingeladene Person bekommt einen eigenen Link mit eigenem Zugangsgeheimnis. Der Server kennt
-- nur dessen Hash. Ein Zugang lässt sich einzeln widerrufen, z. B. wenn jemand ausscheidet.
-- Name und Link stehen nur verschlüsselt in der Spalte label (Schlüssel aus dem Einladungscode).
-- Mit zugang_pflicht = true gelten nur noch persönliche Links und das Besitzer-Geheimnis.
-- Ausführen: Supabase → SQL Editor → Inhalt einfügen → Run. Mehrfaches Ausführen schadet nicht.

alter table public.mappen add column if not exists zugang_pflicht boolean not null default false;

create table if not exists public.mappe_zugaenge (
  sid         text not null references public.mappen(sid) on delete cascade,
  id          text not null,
  z_hash      text not null,
  rolle       text not null check (rolle in ('planer', 'helfer')),
  label       jsonb,
  erstellt    timestamptz not null default now(),
  zuletzt     timestamptz,
  widerrufen  timestamptz,
  primary key (sid, id)
);
create index if not exists mappe_zugaenge_hash on public.mappe_zugaenge (sid, z_hash);
alter table public.mappe_zugaenge enable row level security;
revoke all on public.mappe_zugaenge from anon, authenticated;

-- Rolle des Aufrufers: 'planer', 'helfer' oder null (kein Zugang mehr)
create or replace function public._mappe_wer(p_sid text, p_plan text) returns text
language plpgsql security definer set search_path = '' as $$
declare m record; z record; h text := public._h(coalesce(p_plan, ''));
begin
  select * into m from public.mappen where sid = p_sid;
  if not found then return null; end if;
  if coalesce(p_plan, '') <> '' then
    if m.owner_hash = h then return 'planer'; end if;
    select * into z from public.mappe_zugaenge where sid = p_sid and z_hash = h;
    if found then
      if z.widerrufen is not null then return null; end if;
      if z.zuletzt is null or z.zuletzt < now() - interval '10 minutes' then
        update public.mappe_zugaenge set zuletzt = now() where sid = p_sid and id = z.id;
      end if;
      return z.rolle;
    end if;
  end if;
  if m.zugang_pflicht then return null; end if;
  if m.plan_hash is null then return 'planer'; end if;
  if coalesce(p_plan, '') <> '' and m.plan_hash = h then return 'planer'; end if;
  return 'helfer';
end $$;
revoke all on function public._mappe_wer(text, text) from public, anon, authenticated;

-- wird von allen Mappen-Funktionen aufgerufen: ohne gültigen Zugang Abbruch
create or replace function public._mappe_planer(p_sid text, p_plan text) returns boolean
language plpgsql security definer set search_path = '' as $$
declare r text;
begin
  r := public._mappe_wer(p_sid, p_plan);
  if r is null then raise exception 'zugang_widerrufen'; end if;
  return r = 'planer';
end $$;
revoke all on function public._mappe_planer(text, text) from public, anon, authenticated;

create or replace function public.mappe_rolle(p_sid text, p_tok text, p_plan text default null)
returns text language plpgsql security definer set search_path = '' as $$
declare r text; m record;
begin
  if not public._mappe_ok(p_sid, p_tok) then raise exception 'mappe_unbekannt'; end if;
  r := public._mappe_wer(p_sid, p_plan);
  if r is null then raise exception 'zugang_widerrufen'; end if;
  select * into m from public.mappen where sid = p_sid;
  if not m.zugang_pflicht and m.plan_hash is null and r = 'planer'
     and m.owner_hash <> public._h(coalesce(p_plan, ''))
     and not exists (select 1 from public.mappe_zugaenge where sid = p_sid and z_hash = public._h(coalesce(p_plan, ''))) then
    return 'alle';
  end if;
  return r;
end $$;

create or replace function public.mappe_zugang_anlegen(p_sid text, p_tok text, p_plan text, p_id text, p_neu text, p_rolle text, p_label jsonb)
returns void language plpgsql security definer set search_path = '' as $$
begin
  if not public._mappe_ok(p_sid, p_tok) then raise exception 'mappe_unbekannt'; end if;
  if not public._mappe_planer(p_sid, p_plan) then raise exception 'keine_berechtigung'; end if;
  if length(coalesce(p_neu, '')) < 20 or length(p_id) > 40 or p_rolle not in ('planer', 'helfer')
     or octet_length(coalesce(p_label::text, '')) > 4000 then raise exception 'ungueltig'; end if;
  if (select count(*) from public.mappe_zugaenge where sid = p_sid) >= 500 then raise exception 'zu_viele'; end if;
  insert into public.mappe_zugaenge (sid, id, z_hash, rolle, label) values (p_sid, p_id, public._h(p_neu), p_rolle, p_label);
end $$;

create or replace function public.mappe_zugaenge(p_sid text, p_tok text, p_plan text default null)
returns table (id text, rolle text, label jsonb, erstellt timestamptz, zuletzt timestamptz, widerrufen timestamptz, ich boolean, pflicht boolean)
language plpgsql security definer set search_path = '' as $$
begin
  if not public._mappe_ok(p_sid, p_tok) then raise exception 'mappe_unbekannt'; end if;
  if not public._mappe_planer(p_sid, p_plan) then raise exception 'keine_berechtigung'; end if;
  return query select z.id, z.rolle, z.label, z.erstellt, z.zuletzt, z.widerrufen,
      z.z_hash = public._h(coalesce(p_plan, '')), m.zugang_pflicht
    from public.mappe_zugaenge z join public.mappen m on m.sid = z.sid
    where z.sid = p_sid order by z.erstellt;
end $$;

-- Widerrufen: Planung darf Päckchen-Zugänge widerrufen, Planungs-Zugänge nur wer die Planung angelegt hat
create or replace function public.mappe_zugang_widerrufen(p_sid text, p_tok text, p_plan text, p_id text)
returns void language plpgsql security definer set search_path = '' as $$
declare r text; own boolean;
begin
  if not public._mappe_ok(p_sid, p_tok) then raise exception 'mappe_unbekannt'; end if;
  if not public._mappe_planer(p_sid, p_plan) then raise exception 'keine_berechtigung'; end if;
  own := exists (select 1 from public.mappen where sid = p_sid and owner_hash = public._h(coalesce(p_plan, '')));
  select rolle into r from public.mappe_zugaenge where sid = p_sid and id = p_id;
  if not found then raise exception 'ungueltig'; end if;
  if r = 'planer' and not own then raise exception 'keine_berechtigung'; end if;
  update public.mappe_zugaenge set widerrufen = now() where sid = p_sid and id = p_id and widerrufen is null;
end $$;

-- Nur persönliche Links zulassen (alte gemeinsame Links sperren); nur wer die Planung angelegt hat
create or replace function public.mappe_zugang_pflicht(p_sid text, p_tok text, p_owner text, p_an boolean)
returns void language plpgsql security definer set search_path = '' as $$
begin
  if not public._mappe_ok(p_sid, p_tok) then raise exception 'mappe_unbekannt'; end if;
  update public.mappen set zugang_pflicht = coalesce(p_an, true) where sid = p_sid and owner_hash = public._h(p_owner);
  if not found then raise exception 'keine_berechtigung'; end if;
end $$;

do $$ declare f text; begin
  foreach f in array array[
    'public.mappe_rolle(text,text,text)',
    'public.mappe_zugang_anlegen(text,text,text,text,text,text,jsonb)', 'public.mappe_zugaenge(text,text,text)',
    'public.mappe_zugang_widerrufen(text,text,text,text)', 'public.mappe_zugang_pflicht(text,text,text,boolean)']
  loop
    execute 'revoke all on function ' || f || ' from public';
    execute 'grant execute on function ' || f || ' to anon, authenticated';
  end loop;
end $$;

notify pgrst, 'reload schema';

create or replace function public.mappe_status(p_sid text, p_tok text, p_plan text default null)
returns table (pflicht boolean, rolle text)
language plpgsql security definer set search_path = '' as $$
declare r text;
begin
  if not public._mappe_ok(p_sid, p_tok) then raise exception 'mappe_unbekannt'; end if;
  r := public._mappe_wer(p_sid, p_plan);
  if r is null then raise exception 'zugang_widerrufen'; end if;
  return query select m.zugang_pflicht, r from public.mappen m where m.sid = p_sid;
end $$;
revoke all on function public.mappe_status(text, text, text) from public;
grant execute on function public.mappe_status(text, text, text) to anon, authenticated;
notify pgrst, 'reload schema';
