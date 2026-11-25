-- admin_all_profiles queried profiles from inside a profiles policy, which made every
-- profiles read fail with "infinite recursion" (so every user looked like a customer).
-- Read the caller's role via a security definer helper instead.
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path to ''
as $$
  select exists (select 1 from public.profiles where id = (select auth.uid()) and role = 'admin');
$$;
revoke execute on function public.is_admin() from public, anon;
grant execute on function public.is_admin() to authenticated;

drop policy if exists admin_all_profiles on public.profiles;
create policy admin_all_profiles on public.profiles for all to authenticated
  using ((select public.is_admin()))
  with check ((select public.is_admin()));

-- Trigger function should not be callable through the public API.
revoke execute on function public.handle_new_user() from anon, authenticated, public;
