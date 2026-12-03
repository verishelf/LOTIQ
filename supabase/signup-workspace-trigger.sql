-- LOTIQ signup-first onboarding.
-- Run after supabase/schema.sql. New Supabase signups receive a dealership and profile automatically.

create or replace function public.handle_new_lotiq_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
declare
  v_dealership_id uuid;
  v_dealership_name text;
  v_full_name text;
begin
  v_dealership_name := coalesce(nullif(trim(new.raw_user_meta_data ->> 'dealership_name'), ''), 'My Dealership');
  v_full_name := nullif(trim(new.raw_user_meta_data ->> 'full_name'), '');

  insert into public.dealerships (name)
  values (v_dealership_name)
  returning id into v_dealership_id;

  insert into public.profiles (id, full_name, dealership_id, role)
  values (new.id, v_full_name, v_dealership_id, 'owner')
  on conflict (id) do nothing;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created_lotiq on auth.users;
create trigger on_auth_user_created_lotiq
after insert on auth.users
for each row execute procedure public.handle_new_lotiq_user();
