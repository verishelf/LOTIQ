-- LOTIQ Service Drive workspace. Run after supabase/schema.sql and data-entry-policies.sql.

create table if not exists public.service_drive_jobs (
  id uuid primary key default gen_random_uuid(),
  dealership_id uuid not null references public.dealerships(id) on delete cascade,
  customer_name text not null,
  stock_number text,
  vehicle text,
  tag text,
  label text default 'No Loaner',
  assigned_role text default 'Porter',
  assigned_to text,
  status text not null default 'Scheduled',
  has_loaner boolean not null default false,
  payment_status text not null default 'Pending',
  inspection_status text not null default 'Not started',
  appointment_at timestamptz,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.service_drive_jobs enable row level security;
drop policy if exists "Users read dealership service drive" on public.service_drive_jobs;
drop policy if exists "Users insert dealership service drive" on public.service_drive_jobs;
drop policy if exists "Users update dealership service drive" on public.service_drive_jobs;
drop policy if exists "Users delete dealership service drive" on public.service_drive_jobs;
create policy "Users read dealership service drive" on public.service_drive_jobs for select using (dealership_id = public.current_dealership_id());
create policy "Users insert dealership service drive" on public.service_drive_jobs for insert with check (dealership_id = public.current_dealership_id());
create policy "Users update dealership service drive" on public.service_drive_jobs for update using (dealership_id = public.current_dealership_id()) with check (dealership_id = public.current_dealership_id());
create policy "Users delete dealership service drive" on public.service_drive_jobs for delete using (dealership_id = public.current_dealership_id());

drop index if exists service_drive_jobs_dealership_time_idx;
create index service_drive_jobs_dealership_time_idx on public.service_drive_jobs (dealership_id, appointment_at);
