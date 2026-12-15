-- LOTIQ production schema. Run this once in the Supabase SQL editor.
create extension if not exists pgcrypto;

create table if not exists public.dealerships (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  dealership_id uuid references public.dealerships(id) on delete set null,
  role text not null default 'operator',
  created_at timestamptz not null default now()
);

create table if not exists public.inventory_units (
  id uuid primary key default gen_random_uuid(),
  dealership_id uuid not null references public.dealerships(id) on delete cascade,
  stock text not null,
  vin text,
  vehicle text not null,
  days integer not null default 0,
  acquisition numeric(12,2) not null default 0,
  recon numeric(12,2) not null default 0,
  market numeric(12,2) not null default 0,
  status text not null default 'In recon',
  profit_risk numeric(12,2) not null default 0,
  created_at timestamptz not null default now(),
  unique(dealership_id, stock)
);

create table if not exists public.actions (
  id uuid primary key default gen_random_uuid(),
  dealership_id uuid not null references public.dealerships(id) on delete cascade,
  title text not null,
  detail text,
  department text,
  priority text not null default 'Medium',
  owner text,
  due_date date,
  status text not null default 'Open',
  created_at timestamptz not null default now()
);

create table if not exists public.service_opportunities (
  id uuid primary key default gen_random_uuid(),
  dealership_id uuid not null references public.dealerships(id) on delete cascade,
  customer_name text not null,
  vehicle text,
  opportunity text,
  amount numeric(12,2) not null default 0,
  status text not null default 'Open',
  last_contact_at timestamptz,
  created_at timestamptz not null default now()
);

alter table public.dealerships enable row level security;
alter table public.profiles enable row level security;
alter table public.inventory_units enable row level security;
alter table public.actions enable row level security;
alter table public.service_opportunities enable row level security;

create or replace function public.current_dealership_id() returns uuid
language sql stable security definer set search_path = public
as $$ select dealership_id from public.profiles where id = auth.uid() $$;

drop policy if exists "Users read their dealership" on public.dealerships;
drop policy if exists "Users read own profile" on public.profiles;
drop policy if exists "Users update own profile" on public.profiles;
drop policy if exists "Users read dealership inventory" on public.inventory_units;
drop policy if exists "Users read dealership actions" on public.actions;
drop policy if exists "Users read dealership service opportunities" on public.service_opportunities;

create policy "Users read their dealership" on public.dealerships for select using (id = public.current_dealership_id());
create policy "Users read own profile" on public.profiles for select using (id = auth.uid());
create policy "Users update own profile" on public.profiles for update using (id = auth.uid()) with check (id = auth.uid());
-- Users may edit their display name, but must not self-assign a role or dealership.
revoke update on table public.profiles from public, anon, authenticated;
grant update (full_name) on table public.profiles to authenticated;
create policy "Users read dealership inventory" on public.inventory_units for select using (dealership_id = public.current_dealership_id());
create policy "Users read dealership actions" on public.actions for select using (dealership_id = public.current_dealership_id());
create policy "Users read dealership service opportunities" on public.service_opportunities for select using (dealership_id = public.current_dealership_id());
