-- CDK CRM via Fortellis: minimal lead-event storage and dealership-scoped sync state.
create table if not exists public.integration_connections (
  id uuid primary key default gen_random_uuid(),
  dealership_id uuid not null references public.dealerships(id) on delete cascade,
  provider text not null check (provider = 'fortellis_cdk_crm'),
  status text not null default 'disconnected' check (status in ('disconnected', 'connected', 'error')),
  subscription_id text,
  connected_by uuid references auth.users(id) on delete set null,
  last_successful_sync_at timestamptz,
  last_sync_record_count integer not null default 0 check (last_sync_record_count >= 0),
  last_error text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (dealership_id, provider),
  check (status <> 'connected' or subscription_id is not null)
);

create table if not exists public.integration_sync_runs (
  id uuid primary key default gen_random_uuid(),
  dealership_id uuid not null references public.dealerships(id) on delete cascade,
  provider text not null check (provider = 'fortellis_cdk_crm'),
  status text not null check (status in ('running', 'succeeded', 'failed')),
  window_start timestamptz,
  started_by uuid references auth.users(id) on delete set null,
  records_processed integer not null default 0 check (records_processed >= 0),
  error_message text,
  started_at timestamptz not null default now(),
  completed_at timestamptz
);

create unique index if not exists integration_sync_runs_one_running_per_provider
  on public.integration_sync_runs (dealership_id, provider)
  where status = 'running';
create index if not exists integration_sync_runs_latest
  on public.integration_sync_runs (dealership_id, provider, started_at desc);

create table if not exists public.cdk_crm_leads (
  id uuid primary key default gen_random_uuid(),
  dealership_id uuid not null references public.dealerships(id) on delete cascade,
  activity_id text not null,
  lead_type text,
  source_created_at timestamptz,
  opportunity_id text,
  customer_id text,
  source_up_type text,
  source_name text,
  sub_source text,
  imported_at timestamptz not null default now(),
  unique (dealership_id, activity_id)
);
create index if not exists cdk_crm_leads_recent
  on public.cdk_crm_leads (dealership_id, source_created_at desc);

alter table public.integration_connections enable row level security;
alter table public.integration_sync_runs enable row level security;
alter table public.cdk_crm_leads enable row level security;

drop policy if exists "Users read dealership integration connections" on public.integration_connections;
drop policy if exists "Users read dealership integration sync runs" on public.integration_sync_runs;
drop policy if exists "Users read dealership CDK CRM leads" on public.cdk_crm_leads;
create policy "Users read dealership integration connections"
  on public.integration_connections for select
  using (dealership_id = public.current_dealership_id());
create policy "Users read dealership integration sync runs"
  on public.integration_sync_runs for select
  using (dealership_id = public.current_dealership_id());
create policy "Users read dealership CDK CRM leads"
  on public.cdk_crm_leads for select
  using (dealership_id = public.current_dealership_id());

revoke all on public.integration_connections, public.integration_sync_runs, public.cdk_crm_leads from anon, authenticated;
grant select on public.integration_connections, public.integration_sync_runs, public.cdk_crm_leads to authenticated;
grant all on public.integration_connections, public.integration_sync_runs, public.cdk_crm_leads to service_role;
