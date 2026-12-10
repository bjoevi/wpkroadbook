-- Freie Nutzung + Einladungslinks ("Mappen")
-- Jede geteilte Planung ist eine Mappe. Inhalt und Belegdateien sind im Browser
-- verschlüsselt; der Schlüssel steckt nur im Einladungslink und erreicht nie den Server.
-- Zugriff nur über die Funktionen unten und nur mit dem Zugangs-Token aus dem Link.
-- Ausführen: Supabase → SQL Editor → Inhalt einfügen → Run. Mehrfaches Ausführen schadet nicht.

create table if not exists public.mappen (
  sid           text primary key,
  tok_hash      text not null,
  owner_hash    text not null,
  erstellt_am   timestamptz not null default now(),
  zuletzt       timestamptz not null default now()
);
create table if not exists public.mappe_daten (
  sid           text not null references public.mappen(sid) on delete cascade,
  bereich       text not null,
  inhalt        jsonb,
  version       int  not null default 1,
  geaendert_am  timestamptz not null default now(),
  primary key (sid, bereich)
);
create table if not exists public.mappe_dateien (
  sid      text not null references public.mappen(sid) on delete cascade,
  id       text not null,
  teil     int  not null,
  anzahl   int  not null,
  daten    text not null,
  primary key (sid, id, teil)
);
alter table public.mappen        enable row level security;
alter table public.mappe_daten   enable row level security;
alter table public.mappe_dateien enable row level security;
revoke all on public.mappen, public.mappe_daten, public.mappe_dateien from anon, authenticated;

create or replace function public._h(t text) returns text
language sql immutable set search_path = '' as $$ select encode(sha256(convert_to(coalesce(t,''), 'UTF8')), 'hex') $$;
revoke all on function public._h(text) from public, anon, authenticated;

create or replace function public._mappe_ok(p_sid text, p_tok text) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.mappen where sid = p_sid and tok_hash = public._h(p_tok))
$$;
revoke all on function public._mappe_ok(text, text) from public, anon, authenticated;

create or replace function public.mappe_anlegen(p_sid text, p_tok text, p_owner text) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if p_sid !~ '^[0-9a-f]{20}$' or length(p_tok) < 20 or length(p_owner) < 20 then raise exception 'ungueltig'; end if;
  insert into public.mappen (sid, tok_hash, owner_hash) values (p_sid, public._h(p_tok), public._h(p_owner));
end $$;

create or replace function public.mappe_laden(p_sid text, p_tok text, p_bereich text default null)
returns table (bereich text, inhalt jsonb, version int)
language plpgsql security definer set search_path = '' as $$
begin
  if not public._mappe_ok(p_sid, p_tok) then raise exception 'mappe_unbekannt'; end if;
  update public.mappen set zuletzt = now() where sid = p_sid and zuletzt < now() - interval '1 hour';
  return query select d.bereich, d.inhalt, d.version from public.mappe_daten d
    where d.sid = p_sid and (p_bereich is null or d.bereich = p_bereich);
end $$;

create or replace function public.mappe_versionen(p_sid text, p_tok text)
returns table (bereich text, version int)
language plpgsql security definer set search_path = '' as $$
begin
  if not public._mappe_ok(p_sid, p_tok) then raise exception 'mappe_unbekannt'; end if;
  return query select d.bereich, d.version from public.mappe_daten d where d.sid = p_sid;
end $$;

create or replace function public.mappe_speichern(p_sid text, p_tok text, p_bereich text, p_inhalt jsonb, p_version int)
returns int language plpgsql security definer set search_path = '' as $$
declare v int;
begin
  if not public._mappe_ok(p_sid, p_tok) then raise exception 'mappe_unbekannt'; end if;
  if length(p_bereich) > 200 or octet_length(coalesce(p_inhalt::text, '')) > 4000000 then raise exception 'zu_gross'; end if;
  if coalesce(p_version, 0) = 0 then
    if (select count(*) from public.mappe_daten where sid = p_sid) >= 5000 then raise exception 'zu_viele'; end if;
    insert into public.mappe_daten (sid, bereich, inhalt, version) values (p_sid, p_bereich, p_inhalt, 1)
      on conflict (sid, bereich) do nothing;
    if not found then raise exception 'konflikt'; end if;
    return 1;
  end if;
  update public.mappe_daten set inhalt = p_inhalt, version = version + 1, geaendert_am = now()
   where sid = p_sid and bereich = p_bereich and version = p_version
  returning version into v;
  if v is null then raise exception 'konflikt'; end if;
  return v;
end $$;

create or replace function public.mappe_datei_speichern(p_sid text, p_tok text, p_id text, p_teil int, p_anzahl int, p_daten text)
returns void language plpgsql security definer set search_path = '' as $$
begin
  if not public._mappe_ok(p_sid, p_tok) then raise exception 'mappe_unbekannt'; end if;
  if length(p_id) > 64 or p_teil < 0 or p_anzahl < 1 or p_anzahl > 40 or p_teil >= p_anzahl or length(p_daten) > 1500000 then raise exception 'ungueltig'; end if;
  if (select coalesce(sum(length(daten)), 0) from public.mappe_dateien where sid = p_sid) > 300000000 then raise exception 'zu_gross'; end if;
  insert into public.mappe_dateien (sid, id, teil, anzahl, daten) values (p_sid, p_id, p_teil, p_anzahl, p_daten)
    on conflict (sid, id, teil) do update set anzahl = excluded.anzahl, daten = excluded.daten;
end $$;

create or replace function public.mappe_datei_laden(p_sid text, p_tok text, p_id text, p_teil int)
returns table (anzahl int, daten text)
language plpgsql security definer set search_path = '' as $$
begin
  if not public._mappe_ok(p_sid, p_tok) then raise exception 'mappe_unbekannt'; end if;
  return query select f.anzahl, f.daten from public.mappe_dateien f where f.sid = p_sid and f.id = p_id and f.teil = p_teil;
end $$;

create or replace function public.mappe_datei_loeschen(p_sid text, p_tok text, p_id text)
returns void language plpgsql security definer set search_path = '' as $$
begin
  if not public._mappe_ok(p_sid, p_tok) then raise exception 'mappe_unbekannt'; end if;
  delete from public.mappe_dateien where sid = p_sid and id = p_id;
end $$;

create or replace function public.mappe_beenden(p_sid text, p_tok text, p_owner text)
returns void language plpgsql security definer set search_path = '' as $$
begin
  if not public._mappe_ok(p_sid, p_tok) then raise exception 'mappe_unbekannt'; end if;
  if not exists (select 1 from public.mappen where sid = p_sid and owner_hash = public._h(p_owner)) then raise exception 'keine_berechtigung'; end if;
  delete from public.mappen where sid = p_sid;
end $$;

do $$ declare f text; begin
  foreach f in array array[
    'public.mappe_anlegen(text,text,text)', 'public.mappe_laden(text,text,text)', 'public.mappe_versionen(text,text)',
    'public.mappe_speichern(text,text,text,jsonb,int)', 'public.mappe_datei_speichern(text,text,text,int,int,text)',
    'public.mappe_datei_laden(text,text,text,int)', 'public.mappe_datei_loeschen(text,text,text)', 'public.mappe_beenden(text,text,text)']
  loop
    execute 'revoke all on function ' || f || ' from public';
    execute 'grant execute on function ' || f || ' to anon, authenticated';
  end loop;
end $$;
