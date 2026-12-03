-- Enable live Service Drive updates across devices.
-- Run after supabase/service-drive.sql and service-drive-wash-status.sql.

do $$
begin
  if not exists (
    select 1
    from pg_publication_tables
    where pubname = 'supabase_realtime'
      and schemaname = 'public'
      and tablename = 'service_drive_jobs'
  ) then
    alter publication supabase_realtime add table public.service_drive_jobs;
  end if;
end;
$$;
