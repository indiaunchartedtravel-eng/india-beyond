-- India Beyond Wellness public enquiry capture.
-- Apply only to the owner-approved Supabase project after review.
-- Public website visitors may INSERT an enquiry only; they cannot read,
-- update or delete submissions. CRM access remains server-side.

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

revoke all privileges on table public.ib_enquiries from anon, authenticated, public;
grant insert on table public.ib_enquiries to anon;
grant all privileges on table public.ib_enquiries to service_role;

do $$
begin
  if not exists (
    select 1
    from pg_policies
    where schemaname = 'public'
      and tablename = 'ib_enquiries'
      and policyname = 'ib_enquiries_public_insert'
  ) then
    create policy ib_enquiries_public_insert
      on public.ib_enquiries
      for insert
      to anon
      with check (
        contact_name is not null
        and length(btrim(contact_name)) > 0
        and (
          nullif(btrim(email), '') is not null
          or nullif(btrim(phone), '') is not null
        )
      );
  end if;
end
$$;
