-- ==============================================================================
-- Out-of-Band Super Admin Bootstrap (Run ONLY in Supabase SQL Editor)
-- Prerequisites:
--   1. Migrations 0001 through 0006 have been applied.
--   2. The administrator created their own user account in Supabase Authentication
--      (Dashboard -> Authentication -> Users -> Add User, or confirmed email).
--   3. Replace 'REPLACE_WITH_VERIFIED_ADMIN_EMAIL' with your authorised email.
--   NEVER commit real passwords or service-role keys into git.
-- ==============================================================================

DO $$
DECLARE
  v_admin_email text := 'REPLACE_WITH_VERIFIED_ADMIN_EMAIL';
  v_user_id uuid;
BEGIN
  IF v_admin_email = 'REPLACE_WITH_VERIFIED_ADMIN_EMAIL' THEN
    RAISE EXCEPTION 'Set v_admin_email to your verified administrator email before running.';
  END IF;

  SELECT id INTO v_user_id
  FROM auth.users
  WHERE lower(email) = lower(v_admin_email)
  LIMIT 1;

  IF v_user_id IS NULL THEN
    RAISE EXCEPTION 'No auth.users account found for %. Create the user in Supabase Auth first.', v_admin_email;
  END IF;

  INSERT INTO public.profiles (id, email, role, is_active)
  VALUES (v_user_id, v_admin_email, 'super_admin', true)
  ON CONFLICT (id) DO UPDATE
    SET role = 'super_admin',
        is_active = true,
        updated_at = now();
END $$;
