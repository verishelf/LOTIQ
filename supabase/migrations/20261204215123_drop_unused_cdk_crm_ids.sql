-- Remove provider identifiers not used by deduplication or the lead view.
-- The initial CDK import has not been activated and the table is empty.
alter table public.cdk_crm_leads drop column if exists opportunity_id;
alter table public.cdk_crm_leads drop column if exists customer_id;
