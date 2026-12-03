-- Add wash workflow tracking to Service Drive.
-- Run after supabase/service-drive.sql.

alter table public.service_drive_jobs
  add column if not exists wash_status text not null default 'NEEDS WASH';

update public.service_drive_jobs
set wash_status = 'NEEDS WASH'
where wash_status is null or wash_status = '';
