-- Schema initial Pet Co : executer dans Supabase SQL Editor
create table if not exists public.profiles (
 id uuid primary key references auth.users(id) on delete cascade,
 email text, owner_name text not null default 'Ami', pet_name text not null default 'Max',
 breed text not null default 'A preciser', age integer not null default 0 check(age between 0 and 30),
 species text not null default '🐶', created_at timestamptz not null default now()
);
alter table public.profiles enable row level security;
drop policy if exists "own profile select" on public.profiles;
create policy "own profile select" on public.profiles for select using (auth.uid() = id);
drop policy if exists "own profile insert" on public.profiles;
create policy "own profile insert" on public.profiles for insert with check (auth.uid() = id);
drop policy if exists "own profile update" on public.profiles;
create policy "own profile update" on public.profiles for update using (auth.uid() = id) with check (auth.uid() = id);
create table if not exists public.pet_events (
 id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade,
 event_type text not null check(event_type in ('act','alert','media')), description text not null,
 created_at timestamptz not null default now()
);
alter table public.pet_events enable row level security;
drop policy if exists "own events select" on public.pet_events;
create policy "own events select" on public.pet_events for select using (auth.uid() = user_id);
drop policy if exists "own events insert" on public.pet_events;
create policy "own events insert" on public.pet_events for insert with check (auth.uid() = user_id);
drop policy if exists "own events delete" on public.pet_events;
create policy "own events delete" on public.pet_events for delete using (auth.uid() = user_id);
create index if not exists pet_events_user_created_idx on public.pet_events(user_id, created_at desc);
