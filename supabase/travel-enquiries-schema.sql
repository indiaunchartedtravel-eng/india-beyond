-- Optional enquiry storage for the India Beyond website form.
-- Run only in the approved India Beyond Supabase project.
-- The website API writes with the server-only service-role key; do not expose this table to anon clients.
create extension if not exists pgcrypto;

create table if not exists public.travel_enquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  phone text not null,
  country text,
  destination text not null,
  package text,
  arrival_date text not null,
  departure_date text,
  adults text,
  children text,
  budget text,
  accommodation text,
  interests text,
  message text,
  created_at timestamptz not null default now()
);

alter table public.travel_enquiries enable row level security;
