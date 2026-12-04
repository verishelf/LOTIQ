-- LOTIQ impact ledger: run after schema.sql and data-entry-policies.sql.
-- Stores transparent estimates and manually verified outcomes per dealership.

create table if not exists public.impact_records (
  id uuid primary key default gen_random_uuid(),
  dealership_id uuid not null references public.dealerships(id) on delete cascade,
  action_id uuid references public.actions(id) on delete set null,
  title text not null check (char_length(trim(title)) between 1 and 160),
  source text not null check (char_length(trim(source)) between 1 and 240),
  assumptions text not null check (char_length(trim(assumptions)) between 1 and 1000),
  estimated_value numeric(12,2) not null default 0 check (estimated_value >= 0),
  confirmed_value numeric(12,2) check (confirmed_value is null or confirmed_value >= 0),
  status text not null default 'estimated' check (status in ('estimated', 'confirmed', 'not_realized')),
  outcome text check (outcome is null or char_length(outcome) <= 500),
  evidence_summary text check (evidence_summary is null or char_length(evidence_summary) <= 500),
  owner text check (owner is null or char_length(owner) <= 120),
  due_date date,
  verified_at timestamptz,
  created_at timestamptz not null default now(),
  constraint impact_records_status_evidence_check check (
    (status = 'estimated' and confirmed_value is null and verified_at is null)
    or (status = 'confirmed' and confirmed_value is not null
      and nullif(trim(outcome), '') is not null
      and nullif(trim(evidence_summary), '') is not null
      and verified_at is not null)
    or (status = 'not_realized' and confirmed_value = 0
      and nullif(trim(outcome), '') is not null
      and verified_at is not null)
  )
);

create index if not exists impact_records_dealership_created_idx
  on public.impact_records (dealership_id, created_at desc);

-- Do not let a client associate a value record with an action from another dealership.
create or replace function public.check_impact_action_dealership() returns trigger
language plpgsql set search_path = public
as $$
begin
  if new.action_id is not null and not exists (
    select 1 from public.actions
    where id = new.action_id and dealership_id = new.dealership_id
  ) then
    raise exception 'Linked action must belong to the same dealership.' using errcode = '23503';
  end if;
  return new;
end;
$$;

drop trigger if exists impact_action_same_dealership on public.impact_records;
create trigger impact_action_same_dealership
  before insert or update of action_id, dealership_id on public.impact_records
  for each row execute function public.check_impact_action_dealership();

alter table public.impact_records enable row level security;

drop policy if exists "Users read dealership impact records" on public.impact_records;
drop policy if exists "Users insert dealership impact records" on public.impact_records;
drop policy if exists "Users update dealership impact records" on public.impact_records;
drop policy if exists "Users delete dealership impact records" on public.impact_records;

create policy "Users read dealership impact records" on public.impact_records
  for select using (dealership_id = public.current_dealership_id());
create policy "Users insert dealership impact records" on public.impact_records
  for insert with check (dealership_id = public.current_dealership_id());
create policy "Users update dealership impact records" on public.impact_records
  for update using (dealership_id = public.current_dealership_id())
  with check (dealership_id = public.current_dealership_id());
create policy "Users delete dealership impact records" on public.impact_records
  for delete using (dealership_id = public.current_dealership_id());
