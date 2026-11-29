create table if not exists public.website_analytics (
  id bigint generated always as identity primary key,
  page_path text not null,
  referrer_origin text,
  session_id uuid,
  country_code text,
  city text,
  visited_at timestamptz not null default now()
);

create index if not exists website_analytics_visited_at_idx
  on public.website_analytics (visited_at desc);
create index if not exists website_analytics_page_path_idx
  on public.website_analytics (page_path);

alter table public.website_analytics enable row level security;
-- No public policies: analytics writes happen only through the server API
-- using SUPABASE_SERVICE_ROLE_KEY. Never expose that key to the browser.
