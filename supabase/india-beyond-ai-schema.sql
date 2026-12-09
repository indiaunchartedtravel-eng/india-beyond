-- India Beyond AI · initial owner-controlled business schema
-- Run in a new Supabase project only after the owner approves database creation.
create extension if not exists pgcrypto;

create table if not exists public.ib_customers (
 id uuid primary key default gen_random_uuid(), full_name text not null, email text, phone text,
 country text, lead_source text, status text not null default 'new',
 preferences jsonb not null default '{}'::jsonb, notes text,
 consent_marketing boolean not null default false,
 created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table if not exists public.ib_tours (
 id uuid primary key default gen_random_uuid(), code text unique, title text not null, slug text unique,
 destination text not null, duration_days integer, duration_nights integer,
 category text, description text, itinerary jsonb not null default '[]'::jsonb,
 inclusions jsonb not null default '[]'::jsonb, exclusions jsonb not null default '[]'::jsonb,
 supplier_cost numeric(14,2), operating_cost numeric(14,2), selling_price numeric(14,2),
 currency text not null default 'INR', margin_target numeric(6,2), status text not null default 'draft',
 price_verified boolean not null default false, supplier_verified boolean not null default false,
 created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table if not exists public.ib_quotes (
 id uuid primary key default gen_random_uuid(), quote_number text unique not null,
 customer_id uuid references public.ib_customers(id), tour_id uuid references public.ib_tours(id),
 status text not null default 'draft', currency text not null default 'INR',
 line_items jsonb not null default '[]'::jsonb, subtotal numeric(14,2) not null default 0,
 tax numeric(14,2) not null default 0, total numeric(14,2) not null default 0,
 valid_until date, terms text, approved_by text, approved_at timestamptz,
 sent_at timestamptz, created_at timestamptz not null default now()
);
create table if not exists public.ib_bookings (
 id uuid primary key default gen_random_uuid(), booking_reference text unique not null,
 customer_id uuid references public.ib_customers(id), quote_id uuid references public.ib_quotes(id),
 travel_start date, travel_end date, travellers integer not null default 1,
 status text not null default 'enquiry', payment_status text not null default 'unpaid',
 total_amount numeric(14,2) not null default 0, currency text not null default 'INR',
 supplier_confirmed boolean not null default false, owner_approved boolean not null default false,
 confirmation_sent_at timestamptz, delivery_checklist jsonb not null default '[]'::jsonb,
 created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table if not exists public.ib_finance_entries (
 id uuid primary key default gen_random_uuid(), entry_type text not null,
 category text not null, description text, amount numeric(14,2) not null,
 currency text not null default 'INR', booking_id uuid references public.ib_bookings(id),
 transaction_date date not null default current_date, payment_method text,
 reference text, status text not null default 'recorded', approved_by text,
 approved_at timestamptz, created_at timestamptz not null default now()
);
create table if not exists public.ib_tasks (
 id uuid primary key default gen_random_uuid(), title text not null, description text,
 department text not null, assigned_to text, priority text not null default 'normal',
 status text not null default 'open', due_at timestamptz, related_customer_id uuid references public.ib_customers(id),
 related_booking_id uuid references public.ib_bookings(id), requires_approval boolean not null default false,
 completed_at timestamptz, created_at timestamptz not null default now()
);
create table if not exists public.ib_approvals (
 id uuid primary key default gen_random_uuid(), action_type text not null,
 title text not null, description text, payload jsonb not null default '{}'::jsonb,
 status text not null default 'pending', requested_by text not null default 'ai',
 reviewed_by text, reviewed_at timestamptz, decision_note text,
 created_at timestamptz not null default now()
);
create table if not exists public.ib_activity_log (
 id uuid primary key default gen_random_uuid(), actor text not null, action text not null,
 entity_type text, entity_id uuid, details jsonb not null default '{}'::jsonb,
 created_at timestamptz not null default now()
);

-- No public or anonymous access. The service-role key is server-only and must never
-- be exposed to the browser. Keep RLS enabled as an additional safeguard.
do $$
declare t text;
begin
 foreach t in array array['ib_customers','ib_tours','ib_quotes','ib_bookings','ib_finance_entries','ib_tasks','ib_approvals','ib_activity_log']
 loop
  execute format('alter table public.%I enable row level security', t);
 end loop;
end $$;

-- Do not allow authenticated users to bypass row-level security with TRUNCATE.
-- CRM routes must enforce the signed owner session before using the server-only service-role key. The service-role key bypasses RLS.
revoke truncate on table
 public.ib_customers, public.ib_tours, public.ib_quotes, public.ib_bookings,
 public.ib_finance_entries, public.ib_tasks, public.ib_approvals, public.ib_activity_log
from authenticated;


-- Website enquiries are part of the CRM, but public visitors may only submit
-- new website enquiries. All CRM reads and management remain behind the
-- server-side owner session; the service-role key must never reach the browser.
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

-- The application uses a signed owner session and a server-only service-role
-- key. Do not grant direct browser access to private CRM tables.
revoke all privileges on table
 public.ib_customers, public.ib_tours, public.ib_quotes, public.ib_bookings,
 public.ib_finance_entries, public.ib_tasks, public.ib_approvals, public.ib_activity_log
from anon, public, authenticated;
grant all privileges on table
 public.ib_customers, public.ib_tours, public.ib_quotes, public.ib_bookings,
 public.ib_finance_entries, public.ib_tasks, public.ib_approvals, public.ib_activity_log
to service_role;

-- Public visitors can submit only a new website enquiry. They cannot read,
-- update, or delete enquiries. Remove any older permissive policy first.
revoke all privileges on table public.ib_enquiries from anon, public, authenticated;
grant insert on table public.ib_enquiries to anon;
grant all privileges on table public.ib_enquiries to service_role;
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
