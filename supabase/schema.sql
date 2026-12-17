-- DayZero: storage for people who choose to make an account.
-- Run this in Supabase: SQL Editor → New query → paste → Run.
-- The whole file can be run again safely: it never deletes your data.

-- One row per person: all of their DayZero data as one JSON object.
create table if not exists public.user_data (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  data       jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- Row Level Security: each person can only ever read and change their own row.
-- Without this, anyone with the public key could read everyone's data.
alter table public.user_data enable row level security;

drop policy if exists "Read own data" on public.user_data;
create policy "Read own data"
  on public.user_data for select
  using (auth.uid() = user_id);

drop policy if exists "Add own data" on public.user_data;
create policy "Add own data"
  on public.user_data for insert
  with check (auth.uid() = user_id);

drop policy if exists "Change own data" on public.user_data;
create policy "Change own data"
  on public.user_data for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "Delete own data" on public.user_data;
create policy "Delete own data"
  on public.user_data for delete
  using (auth.uid() = user_id);

-- Lets a logged-in person delete their own account (Account page → Delete my account).
-- It removes their login, and "on delete cascade" above removes their data with it.
-- It can only ever delete the account of whoever is calling it.
create or replace function public.delete_my_account()
returns void
language sql
security definer
set search_path = ''
as $$
  delete from auth.users where id = auth.uid();
$$;

revoke execute on function public.delete_my_account() from public, anon;
grant execute on function public.delete_my_account() to authenticated;

-- ===================================================================
-- Community: a forum where people share experiences, advice and their journey.
-- (Like the part above, this can be run again safely.)
-- ===================================================================

-- A person's public face in the community: a pen name (never their email),
-- and, only if they switch it on, a summary of their progress.
create table if not exists public.community_profiles (
  user_id        uuid primary key references auth.users (id) on delete cascade,
  display_name   text not null check (char_length(display_name) between 2 and 30),
  share_progress boolean not null default false,
  -- { addictionId, startDate, pastLongest, pastTotal, restarts }. Never money or anything else.
  journey        jsonb,
  updated_at     timestamptz not null default now(),
  -- The database itself makes sure progress is only stored while sharing is on.
  constraint journey_only_when_shared check (share_progress or journey is null)
);

-- No two people can use the same pen name (ignoring upper/lower case).
create unique index if not exists community_profiles_name_unique
  on public.community_profiles (lower(display_name));

create table if not exists public.forum_posts (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid not null references public.community_profiles (user_id) on delete cascade,
  kind       text not null check (kind in ('experience', 'advice', 'journey', 'question')),
  title      text not null check (char_length(title) between 3 and 120),
  body       text not null check (char_length(body) between 1 and 5000),
  created_at timestamptz not null default now()
);

create index if not exists forum_posts_created_idx on public.forum_posts (created_at desc);

create table if not exists public.forum_replies (
  id         uuid primary key default gen_random_uuid(),
  post_id    uuid not null references public.forum_posts (id) on delete cascade,
  user_id    uuid not null references public.community_profiles (user_id) on delete cascade,
  body       text not null check (char_length(body) between 1 and 3000),
  created_at timestamptz not null default now()
);

create index if not exists forum_replies_post_idx on public.forum_replies (post_id, created_at);

-- Reports go to whoever runs DayZero (Supabase → Table Editor → forum_reports).
-- Nobody can read them through the app, not even the person who reported.
create table if not exists public.forum_reports (
  id          uuid primary key default gen_random_uuid(),
  reporter_id uuid not null references auth.users (id) on delete cascade,
  post_id     uuid references public.forum_posts (id) on delete cascade,
  reply_id    uuid references public.forum_replies (id) on delete cascade,
  reason      text check (char_length(reason) <= 500),
  created_at  timestamptz not null default now(),
  constraint report_has_target check (post_id is not null or reply_id is not null)
);

alter table public.community_profiles enable row level security;
alter table public.forum_posts enable row level security;
alter table public.forum_replies enable row level security;
alter table public.forum_reports enable row level security;

-- Anyone can read the community (pen names, posts, replies, shared progress).
-- Only logged-in people can write, and only as themselves.
drop policy if exists "Anyone reads profiles" on public.community_profiles;
create policy "Anyone reads profiles" on public.community_profiles for select using (true);
drop policy if exists "Add own profile" on public.community_profiles;
create policy "Add own profile" on public.community_profiles for insert
  with check (auth.uid() = user_id);
drop policy if exists "Change own profile" on public.community_profiles;
create policy "Change own profile" on public.community_profiles for update
  using (auth.uid() = user_id) with check (auth.uid() = user_id);
drop policy if exists "Delete own profile" on public.community_profiles;
create policy "Delete own profile" on public.community_profiles for delete
  using (auth.uid() = user_id);

drop policy if exists "Anyone reads posts" on public.forum_posts;
create policy "Anyone reads posts" on public.forum_posts for select using (true);
drop policy if exists "Write own posts" on public.forum_posts;
create policy "Write own posts" on public.forum_posts for insert
  with check (auth.uid() = user_id);
drop policy if exists "Delete own posts" on public.forum_posts;
create policy "Delete own posts" on public.forum_posts for delete
  using (auth.uid() = user_id);

drop policy if exists "Anyone reads replies" on public.forum_replies;
create policy "Anyone reads replies" on public.forum_replies for select using (true);
drop policy if exists "Write own replies" on public.forum_replies;
create policy "Write own replies" on public.forum_replies for insert
  with check (auth.uid() = user_id);
drop policy if exists "Delete own replies" on public.forum_replies;
create policy "Delete own replies" on public.forum_replies for delete
  using (auth.uid() = user_id);

drop policy if exists "Send own reports" on public.forum_reports;
create policy "Send own reports" on public.forum_reports for insert
  to authenticated with check (auth.uid() = reporter_id);
