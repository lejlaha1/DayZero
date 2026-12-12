-- DayZero: storage for people who choose to make an account.
-- Run this once in Supabase: SQL Editor → New query → paste → Run.

-- One row per person: all of their DayZero data as one JSON object.
create table if not exists public.user_data (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  data       jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- Row Level Security: each person can only ever read and change their own row.
-- Without this, anyone with the public key could read everyone's data.
alter table public.user_data enable row level security;

create policy "Read own data"
  on public.user_data for select
  using (auth.uid() = user_id);

create policy "Add own data"
  on public.user_data for insert
  with check (auth.uid() = user_id);

create policy "Change own data"
  on public.user_data for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Delete own data"
  on public.user_data for delete
  using (auth.uid() = user_id);
