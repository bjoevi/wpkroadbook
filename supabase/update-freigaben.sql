-- Geteilte Web-Version des Roadbooks als Link.
-- Der Inhalt wird im Browser mit AES-GCM verschlüsselt, der Schlüssel steht nur im Link (#…) und kommt nie zum Server.
-- Automatisch gelöscht am 01.01. des Folgejahres.
create table if not exists public.rb_freigaben(
  id text primary key,
  token_hash text not null,
  inhalt text not null,
  erstellt timestamptz not null default now(),
  geaendert timestamptz not null default now(),
  ablauf timestamptz not null
);
alter table public.rb_freigaben enable row level security;
revoke all on public.rb_freigaben from anon, authenticated;

create or replace function public.rb_freigabe_speichern(p_id text, p_token text, p_inhalt text)
returns text language plpgsql security definer set search_path = public, extensions as $$
declare v_id text; v_ablauf timestamptz;
begin
  delete from rb_freigaben where ablauf < now();
  if p_token is null or length(p_token) < 32 then raise exception 'token_ungueltig'; end if;
  if p_inhalt is null or length(p_inhalt) > 15000000 then raise exception 'zu_gross'; end if;
  v_ablauf := (date_trunc('year', now() at time zone 'Europe/Berlin') + interval '1 year') at time zone 'Europe/Berlin';
  if p_id is not null then
    update rb_freigaben set inhalt = p_inhalt, geaendert = now(), ablauf = v_ablauf
      where id = p_id and token_hash = encode(digest(p_token, 'sha256'), 'hex');
    if found then return p_id; end if;
  end if;
  if (select count(*) from rb_freigaben) >= 2000 then raise exception 'speicher_voll'; end if;
  v_id := encode(gen_random_bytes(12), 'hex');
  insert into rb_freigaben(id, token_hash, inhalt, ablauf) values (v_id, encode(digest(p_token, 'sha256'), 'hex'), p_inhalt, v_ablauf);
  return v_id;
end $$;

create or replace function public.rb_freigabe_laden(p_id text)
returns text language sql security definer set search_path = public stable as $$
  select inhalt from rb_freigaben where id = p_id and ablauf > now();
$$;

create or replace function public.rb_freigabe_loeschen(p_id text, p_token text)
returns boolean language plpgsql security definer set search_path = public, extensions as $$
begin
  delete from rb_freigaben where id = p_id and token_hash = encode(digest(p_token, 'sha256'), 'hex');
  return found;
end $$;

revoke all on function public.rb_freigabe_speichern(text, text, text) from public;
revoke all on function public.rb_freigabe_laden(text) from public;
revoke all on function public.rb_freigabe_loeschen(text, text) from public;
grant execute on function public.rb_freigabe_speichern(text, text, text) to anon, authenticated;
grant execute on function public.rb_freigabe_laden(text) to anon, authenticated;
grant execute on function public.rb_freigabe_loeschen(text, text) to anon, authenticated;
