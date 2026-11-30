-- India Uncharted website enquiries and CRM conversion link.
-- Safe to apply more than once; existing enquiry records are preserved.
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
  status text not null default 'new'
    check (status in ('new','contacted','qualified','quoted','converted','closed_lost')),
  customer_id uuid references public.ib_customers(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint ib_enquiries_contact_method check (coalesce(nullif(email,''), nullif(phone,'')) is not null),
  constraint ib_enquiries_dates check (
    departure_date is null or (arrival_date is not null and departure_date >= arrival_date)
  )
);

-- Bring forward installations where the table was created manually or by an
-- earlier schema script with only a subset of the current website fields.
alter table public.ib_enquiries
  add column if not exists contact_name text,
  add column if not exists email text,
  add column if not exists phone text,
  add column if not exists country text,
  add column if not exists destination text,
  add column if not exists centre_name text,
  add column if not exists programme text,
  add column if not exists arrival_date date,
  add column if not exists departure_date date,
  add column if not exists travellers text,
  add column if not exists budget text,
  add column if not exists interest text,
  add column if not exists message text,
  add column if not exists source text not null default 'website',
  add column if not exists status text not null default 'new';
alter table public.ib_enquiries
  add column if not exists customer_id uuid references public.ib_customers(id) on delete set null;
alter table public.ib_enquiries
  add column if not exists updated_at timestamptz not null default now();

create index if not exists ib_enquiries_created_at_idx
  on public.ib_enquiries (created_at desc);
create index if not exists ib_enquiries_status_idx
  on public.ib_enquiries (status);
create index if not exists ib_enquiries_customer_id_idx
  on public.ib_enquiries (customer_id);

alter table public.ib_enquiries enable row level security;
revoke all on table public.ib_enquiries from anon, authenticated;
grant insert on table public.ib_enquiries to anon;
grant all on table public.ib_enquiries to service_role;

drop policy if exists website_can_submit_enquiries on public.ib_enquiries;
create policy website_can_submit_enquiries
  on public.ib_enquiries for insert to anon
  with check (
    status = 'new'
    and source = 'website'
    and contact_name is not null
    and (nullif(email,'') is not null or nullif(phone,'') is not null)
    and customer_id is null
  );

drop policy if exists service_role_manage_enquiries on public.ib_enquiries;
create policy service_role_manage_enquiries
  on public.ib_enquiries for all to service_role
  using (true) with check (true);

create or replace function public.ib_enquiries_set_updated_at()
returns trigger language plpgsql
set search_path = public, pg_temp
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists ib_enquiries_updated_at on public.ib_enquiries;
create trigger ib_enquiries_updated_at
before update on public.ib_enquiries
for each row execute function public.ib_enquiries_set_updated_at();
