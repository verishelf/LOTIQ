-- Run in the Supabase SQL editor before enabling the public demo-request form.
-- Anonymous visitors may submit bounded inquiry fields; they cannot read, update, or delete leads.
create table if not exists public.marketing_leads (
  id uuid primary key default gen_random_uuid(),
  full_name text not null check (char_length(trim(full_name)) between 2 and 120),
  business_email text not null check (char_length(business_email) <= 254 and business_email ~* '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]+$'),
  dealership_name text not null check (char_length(trim(dealership_name)) between 2 and 160),
  role text not null check (char_length(trim(role)) between 2 and 80),
  focus_area text not null check (char_length(trim(focus_area)) between 2 and 120),
  consent_given boolean not null default false check (consent_given),
  landing_path text not null check (char_length(landing_path) <= 300),
  utm_source text check (utm_source is null or char_length(utm_source) <= 200),
  utm_medium text check (utm_medium is null or char_length(utm_medium) <= 200),
  utm_campaign text check (utm_campaign is null or char_length(utm_campaign) <= 200),
  utm_term text check (utm_term is null or char_length(utm_term) <= 200),
  utm_content text check (utm_content is null or char_length(utm_content) <= 200),
  created_at timestamptz not null default now()
);

-- Keep standard UTM values aligned with lib/utm.ts even for direct table inserts.
-- NOT VALID avoids scanning legacy rows, while enforcing the rule for new inserts/updates.
do $$
declare
  item text;
  constraint_name text;
begin
  foreach item in array array['source', 'medium', 'campaign', 'term', 'content'] loop
    constraint_name := 'marketing_leads_utm_' || item || '_slug_check';
    if not exists (
      select 1
      from pg_constraint
      where conrelid = 'public.marketing_leads'::regclass
        and conname = constraint_name
    ) then
      execute format(
        'alter table public.marketing_leads add constraint %I check (%I is null or (%I ~ %L and length(regexp_replace(%I, %L, %L, %L)) < 7)) not valid',
        constraint_name,
        'utm_' || item,
        'utm_' || item,
        '^[A-Za-z][A-Za-z0-9._-]{0,99}$',
        'utm_' || item,
        '[^0-9]',
        '',
        'g'
      );
    end if;
  end loop;
end;
$$;

alter table public.marketing_leads enable row level security;
revoke all on table public.marketing_leads from anon, authenticated;
grant insert on table public.marketing_leads to anon, authenticated;
drop policy if exists "Public may submit bounded demo requests" on public.marketing_leads;
create policy "Public may submit bounded demo requests" on public.marketing_leads
  for insert to anon, authenticated
  with check (
    char_length(trim(full_name)) between 2 and 120
    and char_length(trim(dealership_name)) between 2 and 160
    and char_length(trim(role)) between 2 and 80
    and char_length(trim(focus_area)) between 2 and 120
    and consent_given
    and char_length(landing_path) <= 300
  );

comment on table public.marketing_leads is 'Public dealership walkthrough requests; do not grant public read access.';

-- Server-side cooldown prevents rapid duplicate submissions for the same email.
create or replace function public.enforce_marketing_lead_email_cooldown()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  perform pg_advisory_xact_lock(hashtextextended('marketing-lead:' || lower(new.business_email), 0));
  if exists (
    select 1 from public.marketing_leads
    where lower(business_email) = lower(new.business_email)
      and created_at > now() - interval '10 minutes'
  ) then
    raise exception 'A request using this email was recently received. Please wait before trying again.';
  end if;
  return new;
end;
$$;
revoke all on function public.enforce_marketing_lead_email_cooldown() from public, anon, authenticated;

drop trigger if exists marketing_leads_email_cooldown on public.marketing_leads;
create trigger marketing_leads_email_cooldown
  before insert on public.marketing_leads
  for each row execute function public.enforce_marketing_lead_email_cooldown();
