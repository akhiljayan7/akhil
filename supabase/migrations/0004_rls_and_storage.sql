-- ==============================================================================
-- Migration 0004: Strict PostgreSQL Row Level Security (RLS) & Storage Policies
-- Updated per Supabase Postgres Best Practices:
--   * Explicit TO anon / TO authenticated targeting
--   * (select auth.uid()) initPlan caching in RLS expressions
--   * Unexposed private.* SECURITY DEFINER role helpers
-- ==============================================================================

-- Enable RLS on ALL application tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admin_activity_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_pages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.career_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.institutions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.vacancies ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.employer_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.saved_jobs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.job_alerts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cv_templates ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_cv_documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.advertisements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.affiliate_links ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.sponsored_listings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.analytics_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.revenue_ledger ENABLE ROW LEVEL SECURITY;

-- ------------------------------------------------------------------------------
-- 1. PROFILES
-- ------------------------------------------------------------------------------
DROP POLICY IF EXISTS profiles_select_own_or_admin ON public.profiles;
CREATE POLICY profiles_select_own_or_admin ON public.profiles
  FOR SELECT
  TO authenticated
  USING ((select auth.uid()) = id OR private.is_admin_or_above());

DROP POLICY IF EXISTS profiles_update_own ON public.profiles;
CREATE POLICY profiles_update_own ON public.profiles
  FOR UPDATE
  TO authenticated
  USING ((select auth.uid()) = id)
  WITH CHECK ((select auth.uid()) = id);

DROP POLICY IF EXISTS profiles_update_super_admin ON public.profiles;
CREATE POLICY profiles_update_super_admin ON public.profiles
  FOR UPDATE
  TO authenticated
  USING (private.is_super_admin())
  WITH CHECK (private.is_super_admin());

-- ------------------------------------------------------------------------------
-- 2. ADMIN ACTIVITY LOGS (Append-only for admins; NO UPDATE/DELETE policies)
-- ------------------------------------------------------------------------------
DROP POLICY IF EXISTS admin_logs_select_admin ON public.admin_activity_logs;
CREATE POLICY admin_logs_select_admin ON public.admin_activity_logs
  FOR SELECT
  TO authenticated
  USING (private.is_admin_or_above());

DROP POLICY IF EXISTS admin_logs_insert_moderator ON public.admin_activity_logs;
CREATE POLICY admin_logs_insert_moderator ON public.admin_activity_logs
  FOR INSERT
  TO authenticated
  WITH CHECK (private.is_moderator_or_above() AND actor_id = (select auth.uid()));

-- ------------------------------------------------------------------------------
-- 3. SITE PAGES & SITE SETTINGS
-- ------------------------------------------------------------------------------
DROP POLICY IF EXISTS site_pages_public_read ON public.site_pages;
CREATE POLICY site_pages_public_read ON public.site_pages
  FOR SELECT
  TO anon, authenticated
  USING (is_published = true OR private.is_admin_or_above());

DROP POLICY IF EXISTS site_pages_admin_write ON public.site_pages;
CREATE POLICY site_pages_admin_write ON public.site_pages
  FOR ALL
  TO authenticated
  USING (private.is_admin_or_above())
  WITH CHECK (private.is_admin_or_above());

DROP POLICY IF EXISTS site_settings_public_read ON public.site_settings;
CREATE POLICY site_settings_public_read ON public.site_settings
  FOR SELECT
  TO anon, authenticated
  USING (is_public = true OR private.is_admin_or_above());

DROP POLICY IF EXISTS site_settings_admin_write ON public.site_settings;
CREATE POLICY site_settings_admin_write ON public.site_settings
  FOR ALL
  TO authenticated
  USING (private.is_admin_or_above())
  WITH CHECK (private.is_admin_or_above());

-- ------------------------------------------------------------------------------
-- 4. CAREER CATEGORIES & INSTITUTIONS
-- ------------------------------------------------------------------------------
DROP POLICY IF EXISTS categories_public_read ON public.career_categories;
CREATE POLICY categories_public_read ON public.career_categories
  FOR SELECT
  TO anon, authenticated
  USING (is_active = true OR private.is_admin_or_above());

DROP POLICY IF EXISTS categories_admin_write ON public.career_categories;
CREATE POLICY categories_admin_write ON public.career_categories
  FOR ALL
  TO authenticated
  USING (private.is_admin_or_above())
  WITH CHECK (private.is_admin_or_above());

DROP POLICY IF EXISTS institutions_public_read ON public.institutions;
CREATE POLICY institutions_public_read ON public.institutions
  FOR SELECT
  TO anon, authenticated
  USING (is_verified = true OR private.is_moderator_or_above());

DROP POLICY IF EXISTS institutions_admin_write ON public.institutions;
CREATE POLICY institutions_admin_write ON public.institutions
  FOR ALL
  TO authenticated
  USING (private.is_admin_or_above())
  WITH CHECK (private.is_admin_or_above());

-- ------------------------------------------------------------------------------
-- 5. VACANCIES
-- ------------------------------------------------------------------------------
DROP POLICY IF EXISTS vacancies_public_read ON public.vacancies;
CREATE POLICY vacancies_public_read ON public.vacancies
  FOR SELECT
  TO anon, authenticated
  USING (status = 'published' OR private.is_moderator_or_above());

DROP POLICY IF EXISTS vacancies_moderator_admin_write ON public.vacancies;
CREATE POLICY vacancies_moderator_admin_write ON public.vacancies
  FOR ALL
  TO authenticated
  USING (private.is_moderator_or_above())
  WITH CHECK (private.is_moderator_or_above());

-- ------------------------------------------------------------------------------
-- 6. EMPLOYER SUBMISSIONS
-- ------------------------------------------------------------------------------
-- Authenticated users/employers can submit pending listings directly;
-- unauthenticated employer portal submissions route through validated Next.js API.
DROP POLICY IF EXISTS employer_submissions_insert ON public.employer_submissions;
CREATE POLICY employer_submissions_insert ON public.employer_submissions
  FOR INSERT
  TO authenticated
  WITH CHECK (
    status = 'pending'
    AND confirmation_authentic = true
    AND submitted_by = (select auth.uid())
  );

DROP POLICY IF EXISTS employer_submissions_select_own_or_mod ON public.employer_submissions;
CREATE POLICY employer_submissions_select_own_or_mod ON public.employer_submissions
  FOR SELECT
  TO authenticated
  USING (submitted_by = (select auth.uid()) OR private.is_moderator_or_above());

DROP POLICY IF EXISTS employer_submissions_mod_update ON public.employer_submissions;
CREATE POLICY employer_submissions_mod_update ON public.employer_submissions
  FOR UPDATE
  TO authenticated
  USING (private.is_moderator_or_above())
  WITH CHECK (private.is_moderator_or_above());

DROP POLICY IF EXISTS employer_submissions_admin_delete ON public.employer_submissions;
CREATE POLICY employer_submissions_admin_delete ON public.employer_submissions
  FOR DELETE
  TO authenticated
  USING (private.is_admin_or_above());

-- ------------------------------------------------------------------------------
-- 7. SAVED JOBS & JOB ALERTS (Strict personal ownership)
-- ------------------------------------------------------------------------------
DROP POLICY IF EXISTS saved_jobs_owner_all ON public.saved_jobs;
CREATE POLICY saved_jobs_owner_all ON public.saved_jobs
  FOR ALL
  TO authenticated
  USING ((select auth.uid()) = user_id)
  WITH CHECK ((select auth.uid()) = user_id);

DROP POLICY IF EXISTS job_alerts_owner_all ON public.job_alerts;
CREATE POLICY job_alerts_owner_all ON public.job_alerts
  FOR ALL
  TO authenticated
  USING ((select auth.uid()) = user_id)
  WITH CHECK ((select auth.uid()) = user_id);

-- ------------------------------------------------------------------------------
-- 8. CV TEMPLATES & USER CV DOCUMENTS
-- ------------------------------------------------------------------------------
DROP POLICY IF EXISTS cv_templates_public_read ON public.cv_templates;
CREATE POLICY cv_templates_public_read ON public.cv_templates
  FOR SELECT
  TO anon, authenticated
  USING (is_active = true OR private.is_admin_or_above());

DROP POLICY IF EXISTS cv_templates_admin_write ON public.cv_templates;
CREATE POLICY cv_templates_admin_write ON public.cv_templates
  FOR ALL
  TO authenticated
  USING (private.is_admin_or_above())
  WITH CHECK (private.is_admin_or_above());

DROP POLICY IF EXISTS user_cv_docs_owner_all ON public.user_cv_documents;
CREATE POLICY user_cv_docs_owner_all ON public.user_cv_documents
  FOR ALL
  TO authenticated
  USING ((select auth.uid()) = user_id)
  WITH CHECK ((select auth.uid()) = user_id);

-- ------------------------------------------------------------------------------
-- 9. MONETISATION, ANALYTICS & REVENUE
-- ------------------------------------------------------------------------------
DROP POLICY IF EXISTS ads_public_read ON public.advertisements;
CREATE POLICY ads_public_read ON public.advertisements
  FOR SELECT
  TO anon, authenticated
  USING (
    (is_active = true AND (starts_at IS NULL OR starts_at <= now()) AND (ends_at IS NULL OR ends_at >= now()))
    OR private.is_admin_or_above()
  );

DROP POLICY IF EXISTS ads_admin_write ON public.advertisements;
CREATE POLICY ads_admin_write ON public.advertisements
  FOR ALL
  TO authenticated
  USING (private.is_admin_or_above())
  WITH CHECK (private.is_admin_or_above());

DROP POLICY IF EXISTS affiliates_public_read ON public.affiliate_links;
CREATE POLICY affiliates_public_read ON public.affiliate_links
  FOR SELECT
  TO anon, authenticated
  USING (is_active = true OR private.is_admin_or_above());

DROP POLICY IF EXISTS affiliates_admin_write ON public.affiliate_links;
CREATE POLICY affiliates_admin_write ON public.affiliate_links
  FOR ALL
  TO authenticated
  USING (private.is_admin_or_above())
  WITH CHECK (private.is_admin_or_above());

DROP POLICY IF EXISTS sponsored_public_read ON public.sponsored_listings;
CREATE POLICY sponsored_public_read ON public.sponsored_listings
  FOR SELECT
  TO anon, authenticated
  USING (
    (is_active = true AND starts_at <= now() AND ends_at >= now())
    OR private.is_admin_or_above()
  );

DROP POLICY IF EXISTS sponsored_admin_write ON public.sponsored_listings;
CREATE POLICY sponsored_admin_write ON public.sponsored_listings
  FOR ALL
  TO authenticated
  USING (private.is_admin_or_above())
  WITH CHECK (private.is_admin_or_above());

-- Analytics: only server/admin writes; only admin reads
DROP POLICY IF EXISTS analytics_admin_read ON public.analytics_events;
CREATE POLICY analytics_admin_read ON public.analytics_events
  FOR SELECT
  TO authenticated
  USING (private.is_admin_or_above());

DROP POLICY IF EXISTS revenue_admin_all ON public.revenue_ledger;
CREATE POLICY revenue_admin_all ON public.revenue_ledger
  FOR ALL
  TO authenticated
  USING (private.is_admin_or_above())
  WITH CHECK (private.is_admin_or_above());

-- ------------------------------------------------------------------------------
-- 10. SUPABASE STORAGE BUCKETS & POLICIES
-- ------------------------------------------------------------------------------
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES
  (
    'public-assets',
    'public-assets',
    true,
    5242880,
    ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/avif', 'application/pdf']
  ),
  (
    'private-documents',
    'private-documents',
    false,
    10485760,
    ARRAY['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']
  )
ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS public_assets_read ON storage.objects;
CREATE POLICY public_assets_read ON storage.objects
  FOR SELECT
  TO anon, authenticated
  USING (bucket_id = 'public-assets');

DROP POLICY IF EXISTS public_assets_admin_write ON storage.objects;
CREATE POLICY public_assets_admin_write ON storage.objects
  FOR ALL
  TO authenticated
  USING (bucket_id = 'public-assets' AND private.is_admin_or_above())
  WITH CHECK (bucket_id = 'public-assets' AND private.is_admin_or_above());

DROP POLICY IF EXISTS private_docs_owner_all ON storage.objects;
CREATE POLICY private_docs_owner_all ON storage.objects
  FOR ALL
  TO authenticated
  USING (
    bucket_id = 'private-documents'
    AND ((select auth.uid())::text = (storage.foldername(name))[1] OR private.is_admin_or_above())
  )
  WITH CHECK (
    bucket_id = 'private-documents'
    AND ((select auth.uid())::text = (storage.foldername(name))[1] OR private.is_admin_or_above())
  );
