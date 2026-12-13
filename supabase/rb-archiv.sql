-- Jahresarchiv: verschlüsselte Jahresstände (Abrechnung, Päckchen, Etappen, Hotels ohne Personendaten).
-- Der Server sieht nur den SHA-256 des Archiv-Tokens und verschlüsselten Inhalt.
create table if not exists public.rb_archiv(
  id text primary key,
  arch_hash text not null,
  jahr int not null,
  inhalt text not null,
  erstellt timestamptz not null default now(),
  geaendert timestamptz not null default now()
);
create index if not exists rb_archiv_arch on public.rb_archiv(arch_hash);
alter table public.rb_archiv enable row level security;
revoke all on public.rb_archiv from anon, authenticated;

create or replace function public.rb_archiv_speichern(p_token text, p_id text, p_jahr int, p_inhalt text)
returns text language plpgsql security definer set search_path to 'public','extensions' as $$
declare v_h text; v_owner text;
begin
  if p_token is null or p_token !~ '^[0-9a-f]{64}$' then raise exception 'token_ungueltig'; end if;
  if p_id is null or p_id !~ '^[0-9a-f]{24,64}$' then raise exception 'id_ungueltig'; end if;
  if p_jahr is null or p_jahr < 2000 or p_jahr > 2100 then raise exception 'jahr_ungueltig'; end if;
  if p_inhalt is null or p_inhalt !~ '^v1:' or length(p_inhalt) > 3000000 then raise exception 'zu_gross'; end if;
  v_h := encode(digest(p_token, 'sha256'), 'hex');
  select arch_hash into v_owner from rb_archiv where id = p_id;
  if found then
    if v_owner <> v_h then raise exception 'nicht_erlaubt'; end if;
    update rb_archiv set inhalt = p_inhalt, jahr = p_jahr, geaendert = now() where id = p_id;
    return p_id;
  end if;
  if (select count(*) from rb_archiv where arch_hash = v_h) >= 300 then raise exception 'archiv_voll'; end if;
  if (select count(*) from rb_archiv) >= 50000 then raise exception 'speicher_voll'; end if;
  insert into rb_archiv(id, arch_hash, jahr, inhalt) values (p_id, v_h, p_jahr, p_inhalt);
  return p_id;
end $$;

create or replace function public.rb_archiv_laden(p_token text)
returns table(id text, jahr int, inhalt text, geaendert timestamptz) language sql stable security definer set search_path to 'public','extensions' as $$
  select a.id, a.jahr, a.inhalt, a.geaendert from rb_archiv a
  where p_token ~ '^[0-9a-f]{64}$' and a.arch_hash = encode(digest(p_token, 'sha256'), 'hex') order by a.jahr;
$$;

create or replace function public.rb_archiv_loeschen(p_token text, p_id text)
returns boolean language plpgsql security definer set search_path to 'public','extensions' as $$
begin
  delete from rb_archiv where id = p_id and arch_hash = encode(digest(p_token, 'sha256'), 'hex');
  return found;
end $$;

revoke all on function public.rb_archiv_speichern(text,text,int,text) from public;
revoke all on function public.rb_archiv_laden(text) from public;
revoke all on function public.rb_archiv_loeschen(text,text) from public;
grant execute on function public.rb_archiv_speichern(text,text,int,text) to anon, authenticated;
grant execute on function public.rb_archiv_laden(text) to anon, authenticated;
grant execute on function public.rb_archiv_loeschen(text,text) to anon, authenticated;
