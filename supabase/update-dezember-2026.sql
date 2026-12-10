-- Update Dezember 2026 – einmal ausführen: Supabase → SQL Editor → Inhalt einfügen → Run.
-- Ändert nichts an vorhandenen Daten. Mehrfaches Ausführen schadet nicht.
-- Enthält: Wachhalter-Funktion ping(), Tabelle vorlagen (Mitfahrerliste),
--          gemeinsame Abrechnung per Code und den privaten Speicher für Belegfotos.

-- 0. Kleine Abfrage für den automatischen Wachhalter (GitHub Actions).
--    Gibt nur "ok" zurück und liest keine Daten.
create or replace function public.ping() returns text
language sql stable as $$ select 'ok'::text $$;
grant execute on function public.ping() to anon, authenticated;

-- 0b. Vorlagen (z. B. Mitfahrerliste) – nur für angemeldete Mitglieder lesbar.
create table if not exists public.vorlagen (
  name          text primary key,
  inhalt        jsonb not null,
  geaendert_am  timestamptz not null default now()
);
alter table public.vorlagen enable row level security;
drop policy if exists "vorlagen lesen" on public.vorlagen;
create policy "vorlagen lesen" on public.vorlagen for select to authenticated using (public.ist_mitglied());


-- 1. Alle angemeldeten Konvoi-Mitglieder dürfen gemeinsame Abrechnungen speichern.
--    Die Inhalte sind im Browser mit dem Teilen-Code verschlüsselt; die Datenbank sieht nur Zeichensalat.
create or replace function public.speichern(p_konvoi uuid, p_bereich text, p_inhalt jsonb, p_version int)
returns int language plpgsql security definer set search_path = public as $$
declare
  v    int;
  mail text := lower(auth.jwt() ->> 'email');
begin
  if not (public.ist_planer()
          or ((p_bereich like 'abgabe:%' or p_bereich like 'tank:%' or p_bereich like 'abr:%') and public.ist_mitglied())) then
    raise exception 'keine_berechtigung';
  end if;
  if not exists (select 1 from public.konvois where id = p_konvoi) then
    raise exception 'konvoi_unbekannt';
  end if;
  if coalesce(p_version, 0) = 0 then
    insert into public.daten (konvoi_id, bereich, inhalt, version, geaendert_von)
    values (p_konvoi, p_bereich, p_inhalt, 1, mail)
    on conflict (konvoi_id, bereich) do nothing;
    if not found then raise exception 'konflikt'; end if;
    return 1;
  end if;
  update public.daten
     set inhalt = p_inhalt, version = version + 1, geaendert_am = now(), geaendert_von = mail
   where konvoi_id = p_konvoi and bereich = p_bereich and version = p_version
  returning version into v;
  if v is null then raise exception 'konflikt'; end if;
  return v;
end $$;

revoke all on function public.speichern(uuid, text, jsonb, int) from public, anon;
grant execute on function public.speichern(uuid, text, jsonb, int) to authenticated;

-- 2. Privater Dateispeicher für Belegfotos (ebenfalls verschlüsselt abgelegt), max. 20 MB je Datei.
insert into storage.buckets (id, name, public, file_size_limit)
values ('belege', 'belege', false, 20971520)
on conflict (id) do update set public = false, file_size_limit = 20971520;

drop policy if exists "belege lesen" on storage.objects;
create policy "belege lesen" on storage.objects for select to authenticated
  using (bucket_id = 'belege' and public.ist_mitglied());
drop policy if exists "belege hochladen" on storage.objects;
create policy "belege hochladen" on storage.objects for insert to authenticated
  with check (bucket_id = 'belege' and public.ist_mitglied());
drop policy if exists "belege ersetzen" on storage.objects;
create policy "belege ersetzen" on storage.objects for update to authenticated
  using (bucket_id = 'belege' and public.ist_mitglied());
drop policy if exists "belege loeschen" on storage.objects;
create policy "belege loeschen" on storage.objects for delete to authenticated
  using (bucket_id = 'belege' and public.ist_mitglied());
