-- ==============================================================================
-- Migration 0002: Heritage Careers, Institutions, Vacancies, Alerts & Submissions
-- Platform: Akhil TJ Digital Platform (akhiltj.in)
-- ==============================================================================

CREATE TABLE IF NOT EXISTS public.career_categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE,
  name text NOT NULL,
  description text,
  sort_order integer NOT NULL DEFAULT 0,
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

DROP TRIGGER IF EXISTS trg_career_categories_updated_at ON public.career_categories;
CREATE TRIGGER trg_career_categories_updated_at
  BEFORE UPDATE ON public.career_categories
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

CREATE TABLE IF NOT EXISTS public.institutions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE,
  name text NOT NULL,
  institution_type text NOT NULL CHECK (
    institution_type IN (
      'museum',
      'university',
      'research_institute',
      'conservation_lab',
      'archive',
      'library',
      'heritage_foundation',
      'ngo',
      'government',
      'creative_agency',
      'other'
    )
  ),
  country text NOT NULL,
  city text,
  website_url text,
  logo_url text,
  description text,
  is_verified boolean NOT NULL DEFAULT false,
  created_by uuid REFERENCES public.profiles(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_institutions_country ON public.institutions(country);
CREATE INDEX IF NOT EXISTS idx_institutions_verified ON public.institutions(is_verified);

DROP TRIGGER IF EXISTS trg_institutions_updated_at ON public.institutions;
CREATE TRIGGER trg_institutions_updated_at
  BEFORE UPDATE ON public.institutions
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

CREATE TABLE IF NOT EXISTS public.vacancies (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE,
  title text NOT NULL,
  institution_id uuid REFERENCES public.institutions(id) ON DELETE SET NULL,
  institution_name_override text,
  category_id uuid NOT NULL REFERENCES public.career_categories(id) ON DELETE RESTRICT,
  opportunity_type text NOT NULL CHECK (
    opportunity_type IN (
      'job',
      'internship',
      'fellowship',
      'scholarship',
      'volunteering',
      'fsj',
      'bfd',
      'residency',
      'grant'
    )
  ),
  employment_mode text CHECK (
    employment_mode IN (
      'full_time',
      'part_time',
      'contract',
      'project_based',
      'seasonal',
      'stipend',
      'unpaid'
    )
  ),
  workplace_type text NOT NULL DEFAULT 'onsite' CHECK (
    workplace_type IN ('onsite', 'hybrid', 'remote')
  ),
  country text NOT NULL,
  city text,
  region text,
  salary_text text,
  salary_min numeric,
  salary_max numeric,
  salary_currency text,
  deadline_at date,
  is_rolling_deadline boolean NOT NULL DEFAULT false,
  official_apply_url text NOT NULL,
  source_attribution text,
  summary text NOT NULL,
  description text NOT NULL,
  requirements text,
  languages_required text[] NOT NULL DEFAULT '{}',
  experience_level text CHECK (
    experience_level IN (
      'student',
      'early_career',
      'mid_career',
      'senior',
      'academic_research'
    )
  ),
  is_sponsored boolean NOT NULL DEFAULT false,
  sponsor_label text,
  status text NOT NULL DEFAULT 'draft' CHECK (
    status IN ('draft', 'published', 'archived', 'expired')
  ),
  published_at timestamptz,
  created_by uuid REFERENCES public.profiles(id) ON DELETE SET NULL,
  updated_by uuid REFERENCES public.profiles(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  search_tsv tsvector GENERATED ALWAYS AS (
    to_tsvector(
      'english',
      coalesce(title, '') || ' ' ||
      coalesce(institution_name_override, '') || ' ' ||
      coalesce(country, '') || ' ' ||
      coalesce(city, '') || ' ' ||
      coalesce(summary, '') || ' ' ||
      coalesce(description, '')
    )
  ) STORED
);

CREATE INDEX IF NOT EXISTS idx_vacancies_status_deadline ON public.vacancies(status, deadline_at);
CREATE INDEX IF NOT EXISTS idx_vacancies_category ON public.vacancies(category_id);
CREATE INDEX IF NOT EXISTS idx_vacancies_country ON public.vacancies(country);
CREATE INDEX IF NOT EXISTS idx_vacancies_opportunity_type ON public.vacancies(opportunity_type);
CREATE INDEX IF NOT EXISTS idx_vacancies_sponsored ON public.vacancies(is_sponsored) WHERE is_sponsored = true;
CREATE INDEX IF NOT EXISTS idx_vacancies_search_tsv ON public.vacancies USING GIN (search_tsv);

DROP TRIGGER IF EXISTS trg_vacancies_updated_at ON public.vacancies;
CREATE TRIGGER trg_vacancies_updated_at
  BEFORE UPDATE ON public.vacancies
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

CREATE TABLE IF NOT EXISTS public.employer_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  submitted_by uuid REFERENCES public.profiles(id) ON DELETE SET NULL,
  organisation_name text NOT NULL,
  contact_name text NOT NULL,
  contact_email text NOT NULL,
  organisation_website text,
  title text NOT NULL,
  category_id uuid REFERENCES public.career_categories(id) ON DELETE SET NULL,
  opportunity_type text NOT NULL CHECK (
    opportunity_type IN (
      'job',
      'internship',
      'fellowship',
      'scholarship',
      'volunteering',
      'fsj',
      'bfd',
      'residency',
      'grant'
    )
  ),
  workplace_type text NOT NULL DEFAULT 'onsite' CHECK (
    workplace_type IN ('onsite', 'hybrid', 'remote')
  ),
  country text NOT NULL,
  city text,
  salary_text text,
  deadline_at date,
  is_rolling_deadline boolean NOT NULL DEFAULT false,
  official_apply_url text NOT NULL,
  description text NOT NULL,
  wants_sponsored_upgrade boolean NOT NULL DEFAULT false,
  confirmation_authentic boolean NOT NULL DEFAULT false,
  status text NOT NULL DEFAULT 'pending' CHECK (
    status IN ('pending', 'under_review', 'approved', 'rejected')
  ),
  reviewer_id uuid REFERENCES public.profiles(id) ON DELETE SET NULL,
  reviewer_notes text,
  published_vacancy_id uuid REFERENCES public.vacancies(id) ON DELETE SET NULL,
  reviewed_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_employer_submissions_status ON public.employer_submissions(status, created_at DESC);

DROP TRIGGER IF EXISTS trg_employer_submissions_updated_at ON public.employer_submissions;
CREATE TRIGGER trg_employer_submissions_updated_at
  BEFORE UPDATE ON public.employer_submissions
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

CREATE TABLE IF NOT EXISTS public.saved_jobs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  vacancy_id uuid NOT NULL REFERENCES public.vacancies(id) ON DELETE CASCADE,
  notes text,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, vacancy_id)
);

CREATE INDEX IF NOT EXISTS idx_saved_jobs_user ON public.saved_jobs(user_id, created_at DESC);

CREATE TABLE IF NOT EXISTS public.job_alerts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  name text NOT NULL,
  keywords text,
  category_slugs text[] NOT NULL DEFAULT '{}',
  opportunity_types text[] NOT NULL DEFAULT '{}',
  countries text[] NOT NULL DEFAULT '{}',
  frequency text NOT NULL DEFAULT 'weekly' CHECK (frequency IN ('daily', 'weekly')),
  is_active boolean NOT NULL DEFAULT true,
  last_sent_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_job_alerts_active ON public.job_alerts(is_active, frequency);

DROP TRIGGER IF EXISTS trg_job_alerts_updated_at ON public.job_alerts;
CREATE TRIGGER trg_job_alerts_updated_at
  BEFORE UPDATE ON public.job_alerts
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();
