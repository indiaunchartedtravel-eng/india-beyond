-- India Uncharted CMS page content.
-- The table is private by default; public users can read published pages only.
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
grant select on table public.ib_cms_pages to anon;

drop policy if exists published_pages_public_read on public.ib_cms_pages;
create policy published_pages_public_read
  on public.ib_cms_pages
  for select
  to anon
  using (status = 'published');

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

alter function public.ib_cms_pages_set_updated_at() set search_path = public, pg_temp;

drop trigger if exists ib_cms_pages_updated_at on public.ib_cms_pages;
create trigger ib_cms_pages_updated_at
before update on public.ib_cms_pages
for each row execute function public.ib_cms_pages_set_updated_at();
