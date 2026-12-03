-- LOTIQ data-entry policies. Run after supabase/schema.sql.
-- These policies allow signed-in users to manage records only inside their linked dealership.

drop policy if exists "Users insert dealership inventory" on public.inventory_units;
drop policy if exists "Users update dealership inventory" on public.inventory_units;
drop policy if exists "Users delete dealership inventory" on public.inventory_units;
create policy "Users insert dealership inventory" on public.inventory_units for insert with check (dealership_id = public.current_dealership_id());
create policy "Users update dealership inventory" on public.inventory_units for update using (dealership_id = public.current_dealership_id()) with check (dealership_id = public.current_dealership_id());
create policy "Users delete dealership inventory" on public.inventory_units for delete using (dealership_id = public.current_dealership_id());

drop policy if exists "Users insert dealership actions" on public.actions;
drop policy if exists "Users update dealership actions" on public.actions;
drop policy if exists "Users delete dealership actions" on public.actions;
create policy "Users insert dealership actions" on public.actions for insert with check (dealership_id = public.current_dealership_id());
create policy "Users update dealership actions" on public.actions for update using (dealership_id = public.current_dealership_id()) with check (dealership_id = public.current_dealership_id());
create policy "Users delete dealership actions" on public.actions for delete using (dealership_id = public.current_dealership_id());

drop policy if exists "Users insert dealership service opportunities" on public.service_opportunities;
drop policy if exists "Users update dealership service opportunities" on public.service_opportunities;
drop policy if exists "Users delete dealership service opportunities" on public.service_opportunities;
create policy "Users insert dealership service opportunities" on public.service_opportunities for insert with check (dealership_id = public.current_dealership_id());
create policy "Users update dealership service opportunities" on public.service_opportunities for update using (dealership_id = public.current_dealership_id()) with check (dealership_id = public.current_dealership_id());
create policy "Users delete dealership service opportunities" on public.service_opportunities for delete using (dealership_id = public.current_dealership_id());
