-- LOTIQ billing access control.
-- Run after supabase/schema.sql and signup-workspace-trigger.sql.

alter table public.dealerships
  add column if not exists billing_status text not null default 'pending',
  add column if not exists billing_plan text,
  add column if not exists stripe_customer_id text,
  add column if not exists stripe_subscription_id text,
  add column if not exists billing_current_period_end timestamptz;

update public.dealerships
set billing_status = 'pending'
where billing_status is null;

create unique index if not exists dealerships_stripe_customer_id_idx
  on public.dealerships(stripe_customer_id)
  where stripe_customer_id is not null;

create unique index if not exists dealerships_stripe_subscription_id_idx
  on public.dealerships(stripe_subscription_id)
  where stripe_subscription_id is not null;

-- Existing authenticated users may read billing state only for their own dealership.
drop policy if exists "Users read their dealership" on public.dealerships;
create policy "Users read their dealership" on public.dealerships
  for select using (id = public.current_dealership_id());
