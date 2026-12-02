-- LOTIQ first-user bootstrap
-- 1) In Supabase Dashboard > Authentication > Users, create the user with:
--    Email: Frankposada4@icloud.com
--    Set the password there; never insert a plaintext password into SQL.
-- 2) Run this query in the Supabase SQL Editor.

begin;

do $$
declare
  v_user_id uuid;
  v_dealership_id uuid;
begin
  select id into v_user_id
  from auth.users
  where lower(email) = lower('Frankposada4@icloud.com')
  limit 1;

  if v_user_id is null then
    raise exception 'Create the email account in Authentication > Users first.';
  end if;

  insert into public.dealerships (name)
  values ('LOTIQ Dealership')
  on conflict do nothing
  returning id into v_dealership_id;

  if v_dealership_id is null then
    select id into v_dealership_id
    from public.dealerships
    where name = 'LOTIQ Dealership'
    order by created_at asc
    limit 1;
  end if;

  insert into public.profiles (id, full_name, dealership_id, role)
  values (v_user_id, 'Paco Posada', v_dealership_id, 'owner')
  on conflict (id) do update set
    full_name = excluded.full_name,
    dealership_id = excluded.dealership_id,
    role = excluded.role;
end $$;

commit;

-- Verify the account-to-workspace link:
select p.id, p.full_name, p.role, d.name as dealership
from public.profiles p
left join public.dealerships d on d.id = p.dealership_id
where p.id = (select id from auth.users where lower(email) = lower('Frankposada4@icloud.com') limit 1);
