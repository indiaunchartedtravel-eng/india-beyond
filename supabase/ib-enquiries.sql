-- India Beyond public enquiry capture and least-privilege access.
-- Safe to re-run. Existing owner-only authenticated policy is preserved.
-- Public visitors can INSERT new website enquiries only; no public reads or edits.

create extension if not exists pgcrypto;

create table if not exists public.ib_enquiries (
  id uuid primary key default gen_random_uuid(),
  contact_name text not null,
  email text,
  phone text,
  country text,
  destination text,
  centre_name text,
  programme text,
  arrival_date date,
  departure_date date,
  travellers text,
  budget text,
  interest text,
  message text,
  source text not null default 'website',
  status text not null default 'new',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint ib_enquiries_contact_required check (
    length(btrim(contact_name)) > 0
    and (
      nullif(btrim(email), '') is not null
      or nullif(btrim(phone), '') is not null
    )
  ),
  constraint ib_enquiries_date_order check (
    arrival_date is null
    or departure_date is null
    or departure_date >= arrival_date
  )
);

create index if not exists ib_enquiries_created_at_idx
  on public.ib_enquiries (created_at desc);
create index if not exists ib_enquiries_status_idx
  on public.ib_enquiries (status);

alter table public.ib_enquiries enable row level security;

-- Do not remove authenticated grants or the owner_only_all policy used by the CRM.
revoke all privileges on table public.ib_enquiries from anon, public;
grant insert on table public.ib_enquiries to anon;
grant all privileges on table public.ib_enquiries to service_role;

-- Replace any older public insert policies so permissive policies cannot OR
-- together and accidentally allow non-website or non-new submissions.
drop policy if exists ib_enquiries_public_insert on public.ib_enquiries;
drop policy if exists website_public_insert on public.ib_enquiries;

create policy website_public_insert
  on public.ib_enquiries
  for insert
  to anon
  with check (
    source = 'website'
    and status = 'new'
    and contact_name is not null
    and length(btrim(contact_name)) > 0
    and (
      nullif(btrim(email), '') is not null
      or nullif(btrim(phone), '') is not null
    )
  );
