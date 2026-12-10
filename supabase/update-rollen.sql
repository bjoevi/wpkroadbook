-- Rollen für gemeinsame Planungen (Dezember 2026)
-- Planung (Konvoileitung, Geschäftsführung, Team- und Tourleitung): alles lesen und bearbeiten.
-- Päckchen-Zugang (Mitfahrer, Kraftfahrer): Planung lesen, nur Abgaben samt Fotos speichern,
--   Abrechnung und Mitfahrerbeiträge weder lesen noch schreiben.
-- Die Planungsrolle steckt als zusätzliches Geheimnis im Planungslink; der Server kennt nur den Hash.
-- Planungen ohne gesetztes Planungsgeheimnis verhalten sich wie bisher (alle dürfen alles).
-- Ausführen: Supabase → SQL Editor → Inhalt einfügen → Run. Mehrfaches Ausführen schadet nicht.

alter table public.mappen add column if not exists plan_hash text;

create or replace function public._mappe_planer(p_sid text, p_plan text) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.mappen m where m.sid = p_sid and (
    m.plan_hash is null
    or (coalesce(p_plan, '') <> '' and (m.plan_hash = public._h(p_plan) or m.owner_hash = public._h(p_plan)))))
$$;
create or replace function public._helfer_schreiben(b text) returns boolean
language sql immutable set search_path = '' as $$ select b like 'abgabe:%' $$;
create or replace function public._helfer_lesen(b text) returns boolean
language sql immutable set search_path = '' as $$ select not (b like 'abr:%' or b = 'beitraege' or b = 'mitfahrer') $$;
create or replace function public._helfer_datei(i text) returns boolean
language sql immutable set search_path = '' as $$ select i like 'foto-%' $$;
revoke all on function public._mappe_planer(text, text) from public, anon, authenticated;
revoke all on function public._helfer_schreiben(text) from public, anon, authenticated;
revoke all on function public._helfer_lesen(text) from public, anon, authenticated;
revoke all on function public._helfer_datei(text) from public, anon, authenticated;

-- alte Fassungen ohne Rollenparameter entfernen, damit sie nicht an den Rollen vorbei aufgerufen werden können
drop function if exists public.mappe_laden(text, text, text);
drop function if exists public.mappe_versionen(text, text);
drop function if exists public.mappe_speichern(text, text, text, jsonb, int);
drop function if exists public.mappe_datei_speichern(text, text, text, int, int, text);
drop function if exists public.mappe_datei_laden(text, text, text, int);
drop function if exists public.mappe_datei_loeschen(text, text, text);
drop function if exists public.mappe_beenden(text, text, text);

create or replace function public.mappe_laden(p_sid text, p_tok text, p_bereich text default null, p_plan text default null)
returns table (bereich text, inhalt jsonb, version int)
language plpgsql security definer set search_path = '' as $$
declare pl boolean;
begin
  if not public._mappe_ok(p_sid, p_tok) then raise exception 'mappe_unbekannt'; end if;
  pl := public._mappe_planer(p_sid, p_plan);
  update public.mappen set zuletzt = now() where sid = p_sid and zuletzt < now() - interval '1 hour';
  return query select d.bereich, d.inhalt, d.version from public.mappe_daten d
    where d.sid = p_sid and (p_bereich is null or d.bereich = p_bereich) and (pl or public._helfer_lesen(d.bereich));
end $$;

create or replace function public.mappe_versionen(p_sid text, p_tok text, p_plan text default null)
returns table (bereich text, version int)
language plpgsql security definer set search_path = '' as $$
declare pl boolean;
begin
  if not public._mappe_ok(p_sid, p_tok) then raise exception 'mappe_unbekannt'; end if;
  pl := public._mappe_planer(p_sid, p_plan);
  return query select d.bereich, d.version from public.mappe_daten d where d.sid = p_sid and (pl or public._helfer_lesen(d.bereich));
end $$;

create or replace function public.mappe_speichern(p_sid text, p_tok text, p_bereich text, p_inhalt jsonb, p_version int, p_plan text default null)
returns int language plpgsql security definer set search_path = '' as $$
declare v int;
begin
  if not public._mappe_ok(p_sid, p_tok) then raise exception 'mappe_unbekannt'; end if;
  if not (public._mappe_planer(p_sid, p_plan) or public._helfer_schreiben(p_bereich)) then raise exception 'keine_berechtigung'; end if;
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

create or replace function public.mappe_datei_speichern(p_sid text, p_tok text, p_id text, p_teil int, p_anzahl int, p_daten text, p_plan text default null)
returns void language plpgsql security definer set search_path = '' as $$
begin
  if not public._mappe_ok(p_sid, p_tok) then raise exception 'mappe_unbekannt'; end if;
  if not (public._mappe_planer(p_sid, p_plan) or public._helfer_datei(p_id)) then raise exception 'keine_berechtigung'; end if;
  if length(p_id) > 64 or p_teil < 0 or p_anzahl < 1 or p_anzahl > 40 or p_teil >= p_anzahl or length(p_daten) > 1500000 then raise exception 'ungueltig'; end if;
  if (select coalesce(sum(length(daten)), 0) from public.mappe_dateien where sid = p_sid) > 300000000 then raise exception 'zu_gross'; end if;
  insert into public.mappe_dateien (sid, id, teil, anzahl, daten) values (p_sid, p_id, p_teil, p_anzahl, p_daten)
    on conflict (sid, id, teil) do update set anzahl = excluded.anzahl, daten = excluded.daten;
end $$;

create or replace function public.mappe_datei_laden(p_sid text, p_tok text, p_id text, p_teil int, p_plan text default null)
returns table (anzahl int, daten text)
language plpgsql security definer set search_path = '' as $$
begin
  if not public._mappe_ok(p_sid, p_tok) then raise exception 'mappe_unbekannt'; end if;
  if not (public._mappe_planer(p_sid, p_plan) or public._helfer_datei(p_id)) then raise exception 'keine_berechtigung'; end if;
  return query select f.anzahl, f.daten from public.mappe_dateien f where f.sid = p_sid and f.id = p_id and f.teil = p_teil;
end $$;

create or replace function public.mappe_datei_loeschen(p_sid text, p_tok text, p_id text, p_plan text default null)
returns void language plpgsql security definer set search_path = '' as $$
begin
  if not public._mappe_ok(p_sid, p_tok) then raise exception 'mappe_unbekannt'; end if;
  if not (public._mappe_planer(p_sid, p_plan) or public._helfer_datei(p_id)) then raise exception 'keine_berechtigung'; end if;
  delete from public.mappe_dateien where sid = p_sid and id = p_id;
end $$;

create or replace function public.mappe_beenden(p_sid text, p_tok text, p_owner text, p_plan text default null)
returns void language plpgsql security definer set search_path = '' as $$
begin
  if not public._mappe_ok(p_sid, p_tok) then raise exception 'mappe_unbekannt'; end if;
  if not exists (select 1 from public.mappen where sid = p_sid and owner_hash = public._h(p_owner)) then raise exception 'keine_berechtigung'; end if;
  delete from public.mappen where sid = p_sid;
end $$;

-- Welche Rolle hat dieser Link? 'alle' = Rollen nicht eingeschaltet (alte Planung), sonst 'planer' oder 'helfer'
create or replace function public.mappe_rolle(p_sid text, p_tok text, p_plan text default null)
returns text language plpgsql stable security definer set search_path = '' as $$
declare h text;
begin
  if not public._mappe_ok(p_sid, p_tok) then raise exception 'mappe_unbekannt'; end if;
  select plan_hash into h from public.mappen where sid = p_sid;
  if h is null then return 'alle'; end if;
  if public._mappe_planer(p_sid, p_plan) then return 'planer'; end if;
  return 'helfer';
end $$;

-- Rollen einschalten: nur wer die Planung angelegt hat (Besitzer-Geheimnis)
create or replace function public.mappe_rollen_an(p_sid text, p_tok text, p_owner text, p_neu text)
returns void language plpgsql security definer set search_path = '' as $$
begin
  if not public._mappe_ok(p_sid, p_tok) then raise exception 'mappe_unbekannt'; end if;
  if length(coalesce(p_neu, '')) < 20 then raise exception 'ungueltig'; end if;
  update public.mappen set plan_hash = public._h(p_neu) where sid = p_sid and owner_hash = public._h(p_owner);
  if not found then raise exception 'keine_berechtigung'; end if;
end $$;

do $$ declare f text; begin
  foreach f in array array[
    'public.mappe_laden(text,text,text,text)', 'public.mappe_versionen(text,text,text)',
    'public.mappe_speichern(text,text,text,jsonb,int,text)', 'public.mappe_datei_speichern(text,text,text,int,int,text,text)',
    'public.mappe_datei_laden(text,text,text,int,text)', 'public.mappe_datei_loeschen(text,text,text,text)',
    'public.mappe_beenden(text,text,text,text)', 'public.mappe_rolle(text,text,text)', 'public.mappe_rollen_an(text,text,text,text)']
  loop
    execute 'revoke all on function ' || f || ' from public';
    execute 'grant execute on function ' || f || ' to anon, authenticated';
  end loop;
end $$;

notify pgrst, 'reload schema';
