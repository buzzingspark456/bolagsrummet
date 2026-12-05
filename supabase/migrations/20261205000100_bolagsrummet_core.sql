create table if not exists public.editorial_admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table public.editorial_admins enable row level security;
revoke all on public.editorial_admins from anon, authenticated;
grant select on public.editorial_admins to authenticated;
drop policy if exists "Editors can read their own access" on public.editorial_admins;
create policy "Editors can read their own access"
  on public.editorial_admins for select
  to authenticated
  using (user_id = (select auth.uid()));

create or replace function public.is_bolagsrummet_editor()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.editorial_admins
    where user_id = (select auth.uid())
  );
$$;

revoke all on function public.is_bolagsrummet_editor() from public;
grant execute on function public.is_bolagsrummet_editor() to anon, authenticated;

create table if not exists public.articles (
  id text primary key,
  slug text not null unique,
  title text not null,
  ingress text not null,
  body text not null,
  category text not null,
  article_type text not null default 'news' check (article_type in ('news', 'guide', 'comparison', 'native')),
  author jsonb not null default '{}'::jsonb,
  published_at timestamptz not null default now(),
  reading_time_minutes integer not null default 1 check (reading_time_minutes > 0),
  cover_image text not null default '',
  cover_caption text not null default '',
  tags jsonb not null default '[]'::jsonb,
  seo_description text not null default '',
  is_lead boolean not null default false,
  is_secondary_hero boolean not null default false,
  is_wire boolean not null default false,
  is_sponsored boolean not null default false,
  show_bokix_tip boolean not null default false,
  key_takeaways jsonb not null default '[]'::jsonb,
  sources jsonb not null default '[]'::jsonb,
  comparison_rows jsonb not null default '[]'::jsonb,
  faqs jsonb not null default '[]'::jsonb,
  views integer not null default 0,
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.articles enable row level security;
revoke all on public.articles from anon, authenticated;
grant select on public.articles to anon, authenticated;
grant insert, update, delete on public.articles to authenticated;

drop policy if exists "Published articles are public" on public.articles;
create policy "Published articles are public"
  on public.articles for select
  to anon, authenticated
  using (is_published or (select public.is_bolagsrummet_editor()));

drop policy if exists "Editors manage articles" on public.articles;
create policy "Editors manage articles"
  on public.articles for all
  to authenticated
  using ((select public.is_bolagsrummet_editor()))
  with check ((select public.is_bolagsrummet_editor()));

create table if not exists public.ad_inquiries (
  id uuid primary key default gen_random_uuid(),
  company_name text not null check (char_length(company_name) between 2 and 120),
  contact_name text not null check (char_length(contact_name) between 2 and 120),
  email text not null check (char_length(email) <= 254),
  phone text not null default '' check (char_length(phone) <= 40),
  website text not null default '' check (char_length(website) <= 255),
  advertising_goal text not null check (char_length(advertising_goal) between 10 and 2000),
  preferred_format text not null check (preferred_format in ('partnerartikel', 'annonsplats', 'nyhetsbrev', 'radgivning')),
  budget text not null default '',
  consent boolean not null check (consent = true),
  status text not null default 'new' check (status in ('new', 'contacted', 'closed')),
  created_at timestamptz not null default now()
);

create table if not exists public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null unique check (char_length(email) <= 254),
  consent boolean not null check (consent = true),
  status text not null default 'active' check (status in ('active', 'unsubscribed')),
  source text not null default 'website',
  created_at timestamptz not null default now(),
  unsubscribed_at timestamptz
);

alter table public.newsletter_subscribers enable row level security;
revoke all on public.newsletter_subscribers from anon, authenticated;
grant insert on public.newsletter_subscribers to anon, authenticated;
grant select, update, delete on public.newsletter_subscribers to authenticated;

drop policy if exists "Anyone can subscribe to newsletter" on public.newsletter_subscribers;
create policy "Anyone can subscribe to newsletter"
  on public.newsletter_subscribers for insert
  to anon, authenticated
  with check (consent = true and status = 'active');

drop policy if exists "Editors manage newsletter subscribers" on public.newsletter_subscribers;
create policy "Editors manage newsletter subscribers"
  on public.newsletter_subscribers for all
  to authenticated
  using ((select public.is_bolagsrummet_editor()))
  with check ((select public.is_bolagsrummet_editor()));

alter table public.ad_inquiries enable row level security;
revoke all on public.ad_inquiries from anon, authenticated;
grant insert on public.ad_inquiries to anon, authenticated;
grant select, update on public.ad_inquiries to authenticated;

drop policy if exists "Anyone can submit an ad inquiry" on public.ad_inquiries;
create policy "Anyone can submit an ad inquiry"
  on public.ad_inquiries for insert
  to anon, authenticated
  with check (consent = true);

drop policy if exists "Editors read ad inquiries" on public.ad_inquiries;
create policy "Editors read ad inquiries"
  on public.ad_inquiries for select
  to authenticated
  using ((select public.is_bolagsrummet_editor()));

drop policy if exists "Editors update ad inquiries" on public.ad_inquiries;
create policy "Editors update ad inquiries"
  on public.ad_inquiries for update
  to authenticated
  using ((select public.is_bolagsrummet_editor()))
  with check ((select public.is_bolagsrummet_editor()));

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('article-covers', 'article-covers', true, 10485760, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Public can view article covers" on storage.objects;
create policy "Public can view article covers"
  on storage.objects for select
  to anon, authenticated
  using (bucket_id = 'article-covers');

drop policy if exists "Editors upload article covers" on storage.objects;
create policy "Editors upload article covers"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'article-covers' and (select public.is_bolagsrummet_editor()));

drop policy if exists "Editors update article covers" on storage.objects;
create policy "Editors update article covers"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'article-covers' and (select public.is_bolagsrummet_editor()))
  with check (bucket_id = 'article-covers' and (select public.is_bolagsrummet_editor()));

drop policy if exists "Editors delete article covers" on storage.objects;
create policy "Editors delete article covers"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'article-covers' and (select public.is_bolagsrummet_editor()));

create table if not exists public.editorial_messages (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('tips', 'correction', 'source')),
  message text not null check (char_length(message) between 10 and 3000),
  source_url text not null default '' check (char_length(source_url) <= 1000),
  created_at timestamptz not null default now()
);

alter table public.editorial_messages enable row level security;
revoke all on public.editorial_messages from anon, authenticated;
grant insert on public.editorial_messages to anon, authenticated;
grant select on public.editorial_messages to authenticated;

drop policy if exists "Anyone can send an editorial message" on public.editorial_messages;
create policy "Anyone can send an editorial message"
  on public.editorial_messages for insert
  to anon, authenticated
  with check (char_length(message) between 10 and 3000);

drop policy if exists "Editors read editorial messages" on public.editorial_messages;
create policy "Editors read editorial messages"
  on public.editorial_messages for select
  to authenticated
  using ((select public.is_bolagsrummet_editor()));
