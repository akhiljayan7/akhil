-- ==============================================================================
-- Migration 0003: CV/Letter Templates, Monetisation, Analytics & Revenue
-- Platform: Akhil TJ Digital Platform (akhiltj.in)
-- ==============================================================================

CREATE TABLE IF NOT EXISTS public.cv_templates (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE,
  name text NOT NULL,
  builder_kind text NOT NULL CHECK (builder_kind IN ('cv', 'letter')),
  variant text NOT NULL CHECK (
    variant IN (
      'academic_cv',
      'museum_cv',
      'conservation_cv',
      'european_cv',
      'cover_letter',
      'motivation_letter',
      'statement_of_purpose',
      'application_email'
    )
  ),
  description text NOT NULL,
  structure_json jsonb NOT NULL DEFAULT '{}'::jsonb,
  is_premium boolean NOT NULL DEFAULT false,
  price_inr integer NOT NULL DEFAULT 0,
  price_usd integer NOT NULL DEFAULT 0,
  is_active boolean NOT NULL DEFAULT true,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

DROP TRIGGER IF EXISTS trg_cv_templates_updated_at ON public.cv_templates;
CREATE TRIGGER trg_cv_templates_updated_at
  BEFORE UPDATE ON public.cv_templates
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

CREATE TABLE IF NOT EXISTS public.user_cv_documents (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  template_id uuid REFERENCES public.cv_templates(id) ON DELETE SET NULL,
  builder_kind text NOT NULL CHECK (builder_kind IN ('cv', 'letter')),
  variant text NOT NULL,
  title text NOT NULL,
  document_json jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_user_cv_documents_user ON public.user_cv_documents(user_id, updated_at DESC);

DROP TRIGGER IF EXISTS trg_user_cv_documents_updated_at ON public.user_cv_documents;
CREATE TRIGGER trg_user_cv_documents_updated_at
  BEFORE UPDATE ON public.user_cv_documents
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

CREATE TABLE IF NOT EXISTS public.advertisements (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  placement text NOT NULL CHECK (
    placement IN (
      'careers_top_banner',
      'jobs_sidebar',
      'jobs_in_feed',
      'resources_inline',
      'builder_footer'
    )
  ),
  network text NOT NULL DEFAULT 'direct' CHECK (network IN ('adsense', 'direct', 'institutional_partner')),
  sponsor_name text,
  image_url text,
  target_url text,
  adsense_slot_id text,
  disclosure_label text NOT NULL DEFAULT 'Sponsored Advertisement',
  is_active boolean NOT NULL DEFAULT false,
  starts_at timestamptz,
  ends_at timestamptz,
  impressions integer NOT NULL DEFAULT 0,
  clicks integer NOT NULL DEFAULT 0,
  created_by uuid REFERENCES public.profiles(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

DROP TRIGGER IF EXISTS trg_advertisements_updated_at ON public.advertisements;
CREATE TRIGGER trg_advertisements_updated_at
  BEFORE UPDATE ON public.advertisements
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

CREATE TABLE IF NOT EXISTS public.affiliate_links (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE,
  title text NOT NULL,
  partner_name text NOT NULL,
  category text NOT NULL,
  destination_url text NOT NULL,
  disclosure_text text NOT NULL DEFAULT 'Affiliate Link — purchases may support Akhil TJ Heritage Careers at no extra cost.',
  description text,
  is_active boolean NOT NULL DEFAULT false,
  clicks integer NOT NULL DEFAULT 0,
  created_by uuid REFERENCES public.profiles(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

DROP TRIGGER IF EXISTS trg_affiliate_links_updated_at ON public.affiliate_links;
CREATE TRIGGER trg_affiliate_links_updated_at
  BEFORE UPDATE ON public.affiliate_links
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

CREATE TABLE IF NOT EXISTS public.sponsored_listings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  vacancy_id uuid NOT NULL REFERENCES public.vacancies(id) ON DELETE CASCADE,
  institution_id uuid REFERENCES public.institutions(id) ON DELETE SET NULL,
  package_name text NOT NULL,
  disclosure_badge text NOT NULL DEFAULT 'Sponsored Opportunity',
  amount_cents integer NOT NULL DEFAULT 0,
  currency text NOT NULL DEFAULT 'USD',
  payment_status text NOT NULL DEFAULT 'pending' CHECK (
    payment_status IN ('pending', 'paid', 'waived', 'cancelled', 'refunded')
  ),
  starts_at timestamptz NOT NULL,
  ends_at timestamptz NOT NULL,
  is_active boolean NOT NULL DEFAULT false,
  created_by uuid REFERENCES public.profiles(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

DROP TRIGGER IF EXISTS trg_sponsored_listings_updated_at ON public.sponsored_listings;
CREATE TRIGGER trg_sponsored_listings_updated_at
  BEFORE UPDATE ON public.sponsored_listings
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

CREATE TABLE IF NOT EXISTS public.analytics_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  event_type text NOT NULL CHECK (
    event_type IN (
      'page_view',
      'vacancy_view',
      'apply_click',
      'cv_download',
      'letter_export',
      'ad_impression',
      'ad_click',
      'affiliate_click'
    )
  ),
  path text,
  entity_id uuid,
  country_code text,
  metadata jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_analytics_events_type_created ON public.analytics_events(event_type, created_at DESC);

CREATE TABLE IF NOT EXISTS public.revenue_ledger (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  stream text NOT NULL CHECK (
    stream IN (
      'adsense',
      'affiliate',
      'sponsored_vacancy',
      'employer_promotion',
      'premium_cv_template',
      'paid_cv_review',
      'institutional_partnership'
    )
  ),
  reference_id uuid,
  description text NOT NULL,
  amount_cents integer NOT NULL,
  currency text NOT NULL DEFAULT 'USD',
  status text NOT NULL DEFAULT 'recorded' CHECK (status IN ('pending', 'recorded', 'paid_out', 'refunded')),
  recorded_at timestamptz NOT NULL DEFAULT now(),
  created_by uuid REFERENCES public.profiles(id) ON DELETE SET NULL
);

CREATE INDEX IF NOT EXISTS idx_revenue_ledger_stream_date ON public.revenue_ledger(stream, recorded_at DESC);
