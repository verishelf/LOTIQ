-- Prevent users from escalating their role or changing dealership membership
-- through the self-service profile update policy. Only display-name edits are
-- available to authenticated clients; trusted server workflows retain access.
revoke update on table public.profiles from public, anon, authenticated;
grant update (full_name) on table public.profiles to authenticated;
