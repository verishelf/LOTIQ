-- Run this once if the LOTIQ schema was already applied before profile editing was added.
drop policy if exists "Users update own profile" on public.profiles;
create policy "Users update own profile" on public.profiles
for update using (id = auth.uid()) with check (id = auth.uid());
