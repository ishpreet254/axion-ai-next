-- AXION AI: database schema for optional accounts (run once in the Supabase SQL editor).
-- Stores ONLY learning-plan progress per signed-in user. No names, ages or assessment answers.
-- The sign-in email lives in Supabase Auth (auth.users), not in this table.

create table if not exists public.plans (
  user_id    uuid        not null references auth.users (id) on delete cascade,
  career_id  text        not null check (char_length(career_id) <= 60),
  data       jsonb       not null check (pg_column_size(data) < 20000),
  updated_at timestamptz not null default now(),
  primary key (user_id, career_id)
);

alter table public.plans enable row level security;

-- Each user can read and write only their own rows.
create policy "plans_select_own" on public.plans
  for select to authenticated using ((select auth.uid()) = user_id);

create policy "plans_insert_own" on public.plans
  for insert to authenticated with check ((select auth.uid()) = user_id);

create policy "plans_update_own" on public.plans
  for update to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

create policy "plans_delete_own" on public.plans
  for delete to authenticated using ((select auth.uid()) = user_id);

-- Deleting a user in Auth removes their plans automatically (on delete cascade).
