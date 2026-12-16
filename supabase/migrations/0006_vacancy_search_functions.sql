-- ==============================================================================
-- Migration 0006: Vacancy Full-Text Search, Partial Indexes & Facet Functions
-- Platform: Akhil TJ Digital Platform (akhiltj.in)
-- Notes:
--   * Uses SECURITY INVOKER so PostgreSQL RLS (status = 'published') is strictly preserved.
--   * Partial index accelerates active published vacancy scans & deadline sorting.
-- ==============================================================================

-- 1. Partial composite index for active published directory queries
CREATE INDEX IF NOT EXISTS idx_vacancies_published_deadline
  ON public.vacancies (deadline_at ASC NULLS LAST, published_at DESC)
  WHERE status = 'published';

CREATE INDEX IF NOT EXISTS idx_vacancies_published_sponsored
  ON public.vacancies (is_sponsored DESC, published_at DESC)
  WHERE status = 'published';

-- 2. Published vacancy search RPC (SECURITY INVOKER, safe websearch_to_tsquery)
CREATE OR REPLACE FUNCTION public.search_published_vacancies(
  p_query text DEFAULT NULL,
  p_category_slug text DEFAULT NULL,
  p_opportunity_type text DEFAULT NULL,
  p_country text DEFAULT NULL,
  p_workplace_type text DEFAULT NULL,
  p_deadline_mode text DEFAULT 'active',
  p_sort_by text DEFAULT 'sponsored_first',
  p_limit integer DEFAULT 20,
  p_offset integer DEFAULT 0
)
RETURNS TABLE (
  id uuid,
  slug text,
  title text,
  institution_id uuid,
  institution_name text,
  institution_verified boolean,
  category_id uuid,
  category_slug text,
  category_name text,
  opportunity_type text,
  employment_mode text,
  workplace_type text,
  country text,
  city text,
  region text,
  salary_text text,
  salary_min numeric,
  salary_max numeric,
  salary_currency text,
  deadline_at date,
  is_rolling_deadline boolean,
  official_apply_url text,
  source_attribution text,
  summary text,
  description text,
  requirements text,
  languages_required text[],
  experience_level text,
  is_sponsored boolean,
  sponsor_label text,
  status text,
  published_at timestamptz,
  created_at timestamptz,
  updated_at timestamptz,
  relevance_rank real,
  total_count bigint
)
LANGUAGE sql
STABLE
SECURITY INVOKER
SET search_path = public
AS $$
  WITH params AS (
    SELECT
      NULLIF(TRIM(p_query), '') AS q_clean,
      CASE
        WHEN NULLIF(TRIM(p_query), '') IS NOT NULL
        THEN websearch_to_tsquery('english', TRIM(p_query))
        ELSE NULL::tsquery
      END AS tsq,
      GREATEST(1, LEAST(COALESCE(p_limit, 20), 50)) AS lim,
      GREATEST(0, COALESCE(p_offset, 0)) AS off
  ),
  matched AS (
    SELECT
      v.*,
      c.slug AS cat_slug,
      c.name AS cat_name,
      COALESCE(i.name, v.institution_name_override) AS inst_name,
      COALESCE(i.is_verified, false) AS inst_verified,
      CASE
        WHEN params.tsq IS NOT NULL THEN ts_rank_cd(v.search_tsv, params.tsq)
        ELSE 0::real
      END AS rank_score
    FROM public.vacancies v
    JOIN public.career_categories c ON c.id = v.category_id
    LEFT JOIN public.institutions i ON i.id = v.institution_id
    CROSS JOIN params
    WHERE v.status = 'published'
      AND (
        NULLIF(TRIM(p_category_slug), '') IS NULL
        OR p_category_slug = 'all'
        OR c.slug = p_category_slug
      )
      AND (
        NULLIF(TRIM(p_opportunity_type), '') IS NULL
        OR p_opportunity_type = 'all'
        OR v.opportunity_type = p_opportunity_type
      )
      AND (
        NULLIF(TRIM(p_workplace_type), '') IS NULL
        OR p_workplace_type = 'all'
        OR v.workplace_type = p_workplace_type
      )
      AND (
        NULLIF(TRIM(p_country), '') IS NULL
        OR v.country ILIKE '%' || TRIM(p_country) || '%'
      )
      AND (
        CASE COALESCE(p_deadline_mode, 'active')
          WHEN 'all' THEN true
          WHEN 'rolling' THEN v.is_rolling_deadline = true
          WHEN 'closing_14d' THEN (
            v.is_rolling_deadline = false
            AND v.deadline_at IS NOT NULL
            AND v.deadline_at >= current_date
            AND v.deadline_at <= (current_date + interval '14 days')::date
          )
          ELSE (
            v.is_rolling_deadline = true
            OR v.deadline_at IS NULL
            OR v.deadline_at >= current_date
          )
        END
      )
      AND (
        params.q_clean IS NULL
        OR v.search_tsv @@ params.tsq
        OR v.title ILIKE '%' || params.q_clean || '%'
        OR COALESCE(i.name, v.institution_name_override, '') ILIKE '%' || params.q_clean || '%'
      )
  )
  SELECT
    m.id,
    m.slug,
    m.title,
    m.institution_id,
    m.inst_name AS institution_name,
    m.inst_verified AS institution_verified,
    m.category_id,
    m.cat_slug AS category_slug,
    m.cat_name AS category_name,
    m.opportunity_type,
    m.employment_mode,
    m.workplace_type,
    m.country,
    m.city,
    m.region,
    m.salary_text,
    m.salary_min,
    m.salary_max,
    m.salary_currency,
    m.deadline_at,
    m.is_rolling_deadline,
    m.official_apply_url,
    m.source_attribution,
    m.summary,
    m.description,
    m.requirements,
    m.languages_required,
    m.experience_level,
    m.is_sponsored,
    m.sponsor_label,
    m.status,
    m.published_at,
    m.created_at,
    m.updated_at,
    m.rank_score AS relevance_rank,
    COUNT(*) OVER() AS total_count
  FROM matched m
  CROSS JOIN params
  ORDER BY
    CASE WHEN p_sort_by = 'sponsored_first' THEN m.is_sponsored END DESC NULLS LAST,
    CASE WHEN p_sort_by = 'relevance' THEN m.rank_score END DESC NULLS LAST,
    CASE WHEN p_sort_by = 'deadline_soon' THEN m.is_rolling_deadline END ASC NULLS LAST,
    CASE WHEN p_sort_by = 'deadline_soon' THEN m.deadline_at END ASC NULLS LAST,
    m.published_at DESC NULLS LAST,
    m.created_at DESC
  LIMIT (SELECT lim FROM params)
  OFFSET (SELECT off FROM params);
$$;

GRANT EXECUTE ON FUNCTION public.search_published_vacancies(
  text, text, text, text, text, text, text, integer, integer
) TO anon, authenticated;

-- 3. Facets RPC for dynamic countries & counts across published vacancies only
CREATE OR REPLACE FUNCTION public.get_published_vacancy_facets()
RETURNS jsonb
LANGUAGE sql
STABLE
SECURITY INVOKER
SET search_path = public
AS $$
  SELECT jsonb_build_object(
    'countries',
    COALESCE(
      (
        SELECT jsonb_agg(row_to_json(c))
        FROM (
          SELECT country, count(*)::int AS total
          FROM public.vacancies
          WHERE status = 'published'
          GROUP BY country
          ORDER BY total DESC, country ASC
        ) c
      ),
      '[]'::jsonb
    ),
    'opportunity_types',
    COALESCE(
      (
        SELECT jsonb_agg(row_to_json(o))
        FROM (
          SELECT opportunity_type, count(*)::int AS total
          FROM public.vacancies
          WHERE status = 'published'
          GROUP BY opportunity_type
          ORDER BY total DESC
        ) o
      ),
      '[]'::jsonb
    )
  );
$$;

GRANT EXECUTE ON FUNCTION public.get_published_vacancy_facets() TO anon, authenticated;
