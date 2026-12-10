-- Coffee bean guestbook for srinidhi's portfolio.
-- Run this once in Supabase: SQL Editor -> New query -> paste -> Run.

create table if not exists public.beans (
  id          bigint generated always as identity primary key,
  name        text not null check (char_length(btrim(name)) between 1 and 40),
  note        text not null default '' check (char_length(note) <= 80),
  created_at  timestamptz not null default now(),
  visitor     text            -- hashed visitor id, used only for rate limiting
);

create index if not exists beans_created_at_idx on public.beans (created_at desc);
create index if not exists beans_visitor_idx on public.beans (visitor, created_at desc);

-- Row Level Security: visitors can read beans and add beans. Nobody can edit or delete
-- them from the website; you can still delete any bean from the Supabase Table Editor.
alter table public.beans enable row level security;

drop policy if exists "anyone can read beans" on public.beans;
create policy "anyone can read beans" on public.beans
  for select to anon using (true);

drop policy if exists "anyone can add a bean" on public.beans;
create policy "anyone can add a bean" on public.beans
  for insert to anon with check (char_length(btrim(name)) between 1 and 40 and char_length(note) <= 80);

-- Visitors only ever see name, note and time, never the hashed visitor id.
revoke all on public.beans from anon;
grant select (id, name, note, created_at) on public.beans to anon;
grant insert (name, note) on public.beans to anon;

-- Spam protection: one bean per visitor per minute, and at most 30 beans a minute overall.
create or replace function public.beans_guard()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  ip text;
begin
  ip := split_part(coalesce(current_setting('request.headers', true)::json ->> 'x-forwarded-for', ''), ',', 1);
  new.visitor := md5(coalesce(nullif(btrim(ip), ''), 'unknown') || 'srinidhis-cafe');
  new.name := btrim(new.name);
  new.note := btrim(coalesce(new.note, ''));
  new.created_at := now();

  if exists (select 1 from public.beans
             where visitor = new.visitor and created_at > now() - interval '1 minute') then
    raise exception 'one bean a minute' using errcode = 'P0001';
  end if;

  if (select count(*) from public.beans where created_at > now() - interval '1 minute') >= 30 then
    raise exception 'the jar is busy' using errcode = 'P0001';
  end if;

  return new;
end;
$$;

drop trigger if exists beans_guard on public.beans;
create trigger beans_guard before insert on public.beans
  for each row execute function public.beans_guard();
