-- ==============================================================================
-- Migration 0001: Core Auth, Profiles, Role Security & Admin Governance
-- Platform: Akhil TJ Digital Platform (akhiltj.in)
-- ==============================================================================

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- 1. Role enumeration (strict hierarchy: candidate < employer < moderator < admin < super_admin)
DO $$
BEGIN
  CREATE TYPE public.app_role AS ENUM (
    'candidate',
    'employer',
    'moderator',
    'admin',
    'super_admin'
  );
EXCEPTION
  WHEN duplicate_object THEN NULL;
END $$;

-- 2. Profiles table synchronized with auth.users
CREATE TABLE IF NOT EXISTS public.profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text NOT NULL UNIQUE,
  full_name text,
  avatar_url text,
  role public.app_role NOT NULL DEFAULT 'candidate',
  is_active boolean NOT NULL DEFAULT true,
  country text,
  organisation text,
  bio text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_profiles_role ON public.profiles(role);
CREATE INDEX IF NOT EXISTS idx_profiles_email ON public.profiles(email);

-- 3. Shared updated_at trigger helper
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  NEW.updated_at := now();
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_profiles_updated_at ON public.profiles;
CREATE TRIGGER trg_profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

-- 4. Unexposed private schema for SECURITY DEFINER RLS helpers
CREATE SCHEMA IF NOT EXISTS private;
REVOKE ALL ON SCHEMA private FROM PUBLIC;
GRANT USAGE ON SCHEMA private TO authenticated;

CREATE OR REPLACE FUNCTION private.current_user_role()
RETURNS public.app_role
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT role
  FROM public.profiles
  WHERE id = (select auth.uid())
    AND is_active = true
  LIMIT 1;
$$;

CREATE OR REPLACE FUNCTION private.is_moderator_or_above()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT COALESCE(
    private.current_user_role() IN ('moderator', 'admin', 'super_admin'),
    false
  );
$$;

CREATE OR REPLACE FUNCTION private.is_admin_or_above()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT COALESCE(
    private.current_user_role() IN ('admin', 'super_admin'),
    false
  );
$$;

CREATE OR REPLACE FUNCTION private.is_super_admin()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT COALESCE(
    private.current_user_role() = 'super_admin',
    false
  );
$$;

REVOKE ALL ON FUNCTION private.current_user_role() FROM PUBLIC;
REVOKE ALL ON FUNCTION private.is_moderator_or_above() FROM PUBLIC;
REVOKE ALL ON FUNCTION private.is_admin_or_above() FROM PUBLIC;
REVOKE ALL ON FUNCTION private.is_super_admin() FROM PUBLIC;

GRANT EXECUTE ON FUNCTION private.current_user_role() TO authenticated;
GRANT EXECUTE ON FUNCTION private.is_moderator_or_above() TO authenticated;
GRANT EXECUTE ON FUNCTION private.is_admin_or_above() TO authenticated;
GRANT EXECUTE ON FUNCTION private.is_super_admin() TO authenticated;

-- 5. Signup trigger: NEVER trust client-supplied role metadata; always start as 'candidate'
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name, role, is_active)
  VALUES (
    NEW.id,
    COALESCE(NEW.email, ''),
    NULLIF(TRIM(COALESCE(NEW.raw_user_meta_data ->> 'full_name', '')), ''),
    'candidate',
    true
  )
  ON CONFLICT (id) DO UPDATE
    SET email = EXCLUDED.email,
        updated_at = now();
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user();

-- 6. Hard database-level guard: prevent users from changing their own role or active status
--    Only service_role / SQL bootstrap (auth.uid() IS NULL) OR an active super_admin modifying
--    a DIFFERENT user can alter role or is_active.
CREATE OR REPLACE FUNCTION public.prevent_role_self_escalation()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_jwt_role text := current_setting('request.jwt.claim.role', true);
  v_transition text := current_setting('app.internal_role_transition', true);
  v_actor_id uuid := auth.uid();
  v_actor_role public.app_role;
BEGIN
  IF (NEW.role IS DISTINCT FROM OLD.role) OR (NEW.is_active IS DISTINCT FROM OLD.is_active) THEN
    -- Allow privileged server / SQL Editor bootstrap when not executing under a user JWT
    IF v_jwt_role = 'service_role' OR v_actor_id IS NULL THEN
      RETURN NEW;
    END IF;

    -- Allow strictly controlled candidate -> employer onboarding transition
    IF v_transition = 'candidate_to_employer'
       AND v_actor_id = OLD.id
       AND OLD.role = 'candidate'
       AND NEW.role = 'employer'
       AND NEW.is_active IS NOT DISTINCT FROM OLD.is_active THEN
      RETURN NEW;
    END IF;

    -- Forbid self-modification of role or account status for ALL authenticated users (including super_admin)
    IF v_actor_id = OLD.id THEN
      RAISE EXCEPTION 'Security violation: users cannot modify their own role or account status.';
    END IF;

    SELECT role INTO v_actor_role
    FROM public.profiles
    WHERE id = v_actor_id AND is_active = true;

    IF v_actor_role IS DISTINCT FROM 'super_admin' THEN
      RAISE EXCEPTION 'Security violation: only an active Super Admin may change user roles or account status.';
    END IF;
  END IF;

  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_prevent_role_self_escalation ON public.profiles;
CREATE TRIGGER trg_prevent_role_self_escalation
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW
  EXECUTE FUNCTION public.prevent_role_self_escalation();

-- Safe onboarding helper: allows a verified candidate to switch ONLY to 'employer' (never moderator/admin/super_admin)
CREATE OR REPLACE FUNCTION public.upgrade_candidate_to_employer(p_organisation text DEFAULT NULL)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_actor_id uuid := auth.uid();
  v_current_role public.app_role;
BEGIN
  IF v_actor_id IS NULL THEN
    RAISE EXCEPTION 'Authentication required.';
  END IF;

  SELECT role INTO v_current_role
  FROM public.profiles
  WHERE id = v_actor_id AND is_active = true;

  IF v_current_role IS DISTINCT FROM 'candidate' THEN
    RAISE EXCEPTION 'Only candidate accounts can switch to employer via onboarding.';
  END IF;

  PERFORM set_config('app.internal_role_transition', 'candidate_to_employer', true);

  UPDATE public.profiles
  SET role = 'employer',
      organisation = COALESCE(NULLIF(TRIM(p_organisation), ''), organisation),
      updated_at = now()
  WHERE id = v_actor_id;
END;
$$;

REVOKE EXECUTE ON FUNCTION public.upgrade_candidate_to_employer(text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.upgrade_candidate_to_employer(text) TO authenticated;

-- 7. Immutable Admin Activity Audit Logs
CREATE TABLE IF NOT EXISTS public.admin_activity_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  actor_id uuid REFERENCES public.profiles(id) ON DELETE SET NULL,
  actor_email text,
  action text NOT NULL,
  entity_type text NOT NULL,
  entity_id text,
  metadata jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_admin_logs_created_at ON public.admin_activity_logs(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_admin_logs_entity ON public.admin_activity_logs(entity_type, entity_id);

-- 8. Website Pages CMS & Settings
CREATE TABLE IF NOT EXISTS public.site_pages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE,
  title text NOT NULL,
  subtitle text,
  content_json jsonb NOT NULL DEFAULT '{}'::jsonb,
  seo_title text,
  seo_description text,
  is_published boolean NOT NULL DEFAULT true,
  updated_by uuid REFERENCES public.profiles(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

DROP TRIGGER IF EXISTS trg_site_pages_updated_at ON public.site_pages;
CREATE TRIGGER trg_site_pages_updated_at
  BEFORE UPDATE ON public.site_pages
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

CREATE TABLE IF NOT EXISTS public.site_settings (
  key text PRIMARY KEY,
  value_json jsonb NOT NULL DEFAULT '{}'::jsonb,
  is_public boolean NOT NULL DEFAULT false,
  description text,
  updated_by uuid REFERENCES public.profiles(id) ON DELETE SET NULL,
  updated_at timestamptz NOT NULL DEFAULT now()
);

DROP TRIGGER IF EXISTS trg_site_settings_updated_at ON public.site_settings;
CREATE TRIGGER trg_site_settings_updated_at
  BEFORE UPDATE ON public.site_settings
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();
