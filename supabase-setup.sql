-- CampusFix schema, RLS, and triggers. Run once in Supabase SQL Editor.
create extension if not exists "pgcrypto";

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null check (char_length(full_name) between 2 and 100),
  role text not null default 'student' check (role in ('student','admin')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.issues (
  id uuid primary key default gen_random_uuid(),
  issue_code text not null unique,
  reporter_id uuid not null references public.profiles(id) on delete cascade,
  title text not null check (char_length(title) between 5 and 120),
  description text not null check (char_length(description) between 10 and 2000),
  category text not null check (category in ('Electricity','Internet','Classroom','Furniture','Cleanliness','Water','Other')),
  location text not null check (char_length(location) between 2 and 100),
  priority text not null default 'Medium' check (priority in ('Low','Medium','High','Critical')),
  status text not null default 'Pending' check (status in ('Pending','In Progress','Resolved')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists issues_reporter_idx on public.issues(reporter_id);
create index if not exists issues_status_idx on public.issues(status);
create index if not exists issues_category_idx on public.issues(category);
create index if not exists issues_priority_idx on public.issues(priority);
create index if not exists issues_created_idx on public.issues(created_at desc);

-- Generic updated_at trigger
create or replace function public.set_updated_at() returns trigger
language plpgsql as $$
begin new.updated_at = now(); return new; end $$;

drop trigger if exists profiles_updated on public.profiles;
create trigger profiles_updated before update on public.profiles
for each row execute function public.set_updated_at();

drop trigger if exists issues_updated on public.issues;
create trigger issues_updated before update on public.issues
for each row execute function public.set_updated_at();

-- Auto-create a profile on signup. Role is ALWAYS 'student' here;
-- the client cannot choose a role (prevents self-promotion).
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, full_name, role)
  values (new.id, coalesce(new.raw_user_meta_data->>'full_name', 'Student'), 'student');
  return new;
end $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
for each row execute function public.handle_new_user();

-- Role check helper (security definer avoids recursive RLS on profiles)
create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role = 'admin');
$$;

-- Prevent non-admins from changing role/admin-managed fields on issues or profiles
create or replace function public.guard_protected_columns() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if tg_table_name = 'profiles' then
    if new.role is distinct from old.role and not public.is_admin() then
      raise exception 'Only administrators can change roles';
    end if;
    if new.id is distinct from old.id then
      raise exception 'Profile id cannot change';
    end if;
  elsif tg_table_name = 'issues' then
    if not public.is_admin() then
      if new.status is distinct from old.status
         or new.priority is distinct from old.priority
         or new.reporter_id is distinct from old.reporter_id
         or new.issue_code is distinct from old.issue_code then
        raise exception 'Only administrators can change status, priority or ownership';
      end if;
    end if;
  end if;
  return new;
end $$;

drop trigger if exists profiles_guard on public.profiles;
create trigger profiles_guard before update on public.profiles
for each row execute function public.guard_protected_columns();

drop trigger if exists issues_guard on public.issues;
create trigger issues_guard before update on public.issues
for each row execute function public.guard_protected_columns();

-- Issue code generator: CF-YYYYMMDD-XXXXXX
create or replace function public.generate_issue_code() returns trigger
language plpgsql as $$
begin
  if new.issue_code is null or new.issue_code = '' then
    new.issue_code := 'CF-' || to_char(now(), 'YYYYMMDD') || '-' || upper(substr(encode(gen_random_bytes(4), 'hex'), 1, 6));
  end if;
  return new;
end $$;

drop trigger if exists issues_code on public.issues;
create trigger issues_code before insert on public.issues
for each row execute function public.generate_issue_code();

-- Row Level Security
alter table public.profiles enable row level security;
alter table public.issues enable row level security;

drop policy if exists "profiles_select_own_or_admin" on public.profiles;
create policy "profiles_select_own_or_admin" on public.profiles for select
  using (id = auth.uid() or public.is_admin());

drop policy if exists "profiles_update_own" on public.profiles;
create policy "profiles_update_own" on public.profiles for update
  using (id = auth.uid()) with check (id = auth.uid());

drop policy if exists "issues_select_own_or_admin" on public.issues;
create policy "issues_select_own_or_admin" on public.issues for select
  using (reporter_id = auth.uid() or public.is_admin());

drop policy if exists "issues_insert_own" on public.issues;
create policy "issues_insert_own" on public.issues for insert
  with check (reporter_id = auth.uid() and status = 'Pending');

drop policy if exists "issues_update_admin" on public.issues;
create policy "issues_update_admin" on public.issues for update
  using (public.is_admin()) with check (public.is_admin());

-- No delete policy: students and admins cannot delete issues via the API.

-- =====================================================================
-- ADMIN PROVISIONING (run manually, once, in the SQL Editor).
-- Never add an admin role through the app. Replace the email below with
-- the email of an account you already registered through the website.
-- =====================================================================
-- update public.profiles set role = 'admin'
-- where id = (select id from auth.users where email = 'admin@youruniversity.edu');
