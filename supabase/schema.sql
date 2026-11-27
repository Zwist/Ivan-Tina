-- Tina & Ivan — RSVP table
-- Paste this whole file into Supabase → SQL Editor → Run.
-- Safe to run more than once.

create table if not exists public.rsvps (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  full_name   text not null check (char_length(full_name) between 1 and 200),
  attending   boolean not null,
  guests      smallint not null default 1 check (guests between 0 and 10),
  guest_names text check (char_length(guest_names) <= 500),
  dietary     text check (char_length(dietary) <= 500),
  message     text check (char_length(message) <= 2000)
);

-- Row Level Security: the website (anon / publishable key) may only ADD an RSVP.
-- Nobody can read, change or delete answers through the public key.
-- You see all answers in Supabase → Table Editor → rsvps.
alter table public.rsvps enable row level security;

drop policy if exists "Guests can send an RSVP" on public.rsvps;
create policy "Guests can send an RSVP"
  on public.rsvps
  for insert
  to anon
  with check (true);

revoke all on public.rsvps from anon, authenticated;
grant insert on public.rsvps to anon;

-- Handy summary view for you (not accessible with the public key).
create or replace view public.rsvp_summary
with (security_invoker = true) as
select
  count(*) filter (where attending)                    as responses_yes,
  count(*) filter (where not attending)                as responses_no,
  coalesce(sum(guests) filter (where attending), 0)    as total_guests
from public.rsvps;

revoke all on public.rsvp_summary from anon, authenticated;
