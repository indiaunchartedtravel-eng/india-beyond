-- India Beyond CMS page content
-- Apply only after reviewing in the project's migration workflow. This file does not change production by itself.
create table if not exists public.ib_cms_pages (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  page_type text not null default 'page',
  excerpt text,
  content text not null default '',
  seo_title text,
  seo_description text,
  status text not null default 'draft' check (status in ('draft','published','archived')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.ib_cms_pages enable row level security;
revoke all on table public.ib_cms_pages from anon, authenticated;
grant all on table public.ib_cms_pages to service_role;

create index if not exists ib_cms_pages_status_updated_idx
  on public.ib_cms_pages (status, updated_at desc);

create or replace function public.ib_cms_pages_set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists ib_cms_pages_updated_at on public.ib_cms_pages;
create trigger ib_cms_pages_updated_at
before update on public.ib_cms_pages
for each row execute function public.ib_cms_pages_set_updated_at();
