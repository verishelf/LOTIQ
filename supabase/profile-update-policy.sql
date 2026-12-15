-- Run this once if the LOTIQ schema was already applied before profile editing was added.
drop policy if exists "Users update own profile" on public.profiles;
create policy "Users update own profile" on public.profiles
for update using (id = auth.uid()) with check (id = auth.uid());

-- Keep self-service profile editing limited to the display name. Role and
-- dealership membership must only be changed by trusted server/admin workflows.
revoke update on table public.profiles from public, anon, authenticated;
grant update (full_name) on table public.profiles to authenticated;
