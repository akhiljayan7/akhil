-- ==============================================================================
-- Migration 0005: Verified Taxonomy, Builder Templates & Default Settings Seed
-- IMPORTANT: Zero fabricated vacancies and zero hardcoded credentials.
-- ==============================================================================

-- 1. Eight core heritage career categories
INSERT INTO public.career_categories (slug, name, description, sort_order, is_active)
VALUES
  ('museums', 'Museums', 'Curatorial, collections management, registrars, exhibitions, and museum education roles.', 1, true),
  ('archaeology', 'Archaeology', 'Field excavations, post-excavation analysis, archaeometry, and archaeological research.', 2, true),
  ('conservation', 'Conservation', 'Preventive and remedial conservation of artworks, manuscripts, textiles, metals, and sites.', 3, true),
  ('cultural-heritage', 'Cultural Heritage', 'Heritage management, UNESCO/ICOMOS policy, community heritage, and interpretation.', 4, true),
  ('archives', 'Archives', 'Archival appraisal, records management, palaeography, and digital preservation.', 5, true),
  ('libraries', 'Libraries', 'Special collections, rare books, cataloguing, metadata, and research librarianship.', 6, true),
  ('creative-industries', 'Creative Industries', 'Exhibition design, museum media, 3D visualisation, heritage storytelling, and publishing.', 7, true),
  ('heritage-research', 'Heritage Research', 'MA/PhD fellowships, postdoctoral grants, provenance studies, and interdisciplinary projects.', 8, true)
ON CONFLICT (slug) DO UPDATE
  SET name = EXCLUDED.name,
      description = EXCLUDED.description,
      sort_order = EXCLUDED.sort_order;

-- 2. Initial CV and Application Letter template definitions
INSERT INTO public.cv_templates (slug, name, builder_kind, variant, description, is_premium, sort_order, is_active)
VALUES
  ('academic-cv', 'Academic & Research CV', 'cv', 'academic_cv', 'Structured for MA/PhD applications, fellowships, publications, fieldwork, and conference presentations.', false, 1, true),
  ('museum-cv', 'Museum Professional CV', 'cv', 'museum_cv', 'Tailored for curatorial, collections management, registrarial, and exhibition leadership positions.', false, 2, true),
  ('conservation-cv', 'Conservation Practitioner CV', 'cv', 'conservation_cv', 'Highlights material specialisms, examination/treatment experience, lab safety, and condition documentation.', false, 3, true),
  ('european-cv', 'European-Style Heritage CV', 'cv', 'european_cv', 'Clean reverse-chronological European format with CEFR language matrix and digital competencies.', false, 4, true),
  ('cover-letter', 'Formal Cover Letter', 'letter', 'cover_letter', 'Concise professional cover letter aligned with museum and heritage job criteria.', false, 5, true),
  ('motivation-letter', 'Scholarship & FSJ/BFD Motivation Letter', 'letter', 'motivation_letter', 'Designed for international fellowships, scholarships, and European voluntary services (FSJ/BFD).', false, 6, true),
  ('statement-of-purpose', 'Academic Statement of Purpose', 'letter', 'statement_of_purpose', 'Research-focused statement connecting academic trajectory, methodology, and host institution.', false, 7, true),
  ('application-email', 'Direct Application Email', 'letter', 'application_email', 'Polite, scannable email template for direct institutional applications and speculative inquiries.', false, 8, true)
ON CONFLICT (slug) DO UPDATE
  SET name = EXCLUDED.name,
      description = EXCLUDED.description,
      sort_order = EXCLUDED.sort_order;

-- 3. Default platform settings (public vs private flags)
INSERT INTO public.site_settings (key, value_json, is_public, description)
VALUES
  ('platform_brand', '{"siteName":"Akhil TJ","domain":"akhiltj.in","tagline":"Museology, Cultural Heritage & International Careers"}'::jsonb, true, 'Public brand metadata for akhiltj.in'),
  ('monetisation_controls', '{"adsenseEnabled":false,"affiliatesEnabled":false,"sponsoredListingsEnabled":true,"paidCvReviewEnabled":false}'::jsonb, true, 'Feature flags controlling public monetisation surfaces'),
  ('admin_security_policy', '{"requireMfaForSuperAdmin":false,"allowPublicAdminSignup":false,"sessionMaxHours":12}'::jsonb, false, 'Internal admin security rules')
ON CONFLICT (key) DO NOTHING;

-- 4. Initial published site pages metadata
INSERT INTO public.site_pages (slug, title, subtitle, seo_title, seo_description, is_published)
VALUES
  ('home', 'Akhil TJ — Museologist & International Heritage Careers', 'Museum practice, conservation research, and curated global opportunities in cultural heritage.', 'Akhil TJ | Museologist & Heritage Careers Platform (akhiltj.in)', 'Official digital platform of Akhil Thattaruparambil Jayan — Museology portfolio and international museum, archaeology, and conservation careers.', true),
  ('portfolio', 'Akhil Thattaruparambil Jayan — Curatorial & Conservation Portfolio', 'MA Museology (6th position) · ICOM Member · Exhibitions, Research & Conservation.', 'Portfolio — Akhil Thattaruparambil Jayan | akhiltj.in', 'Explore verified museology education, exhibition leadership, Vazhachal Forest Museum project, PAMA research, and conservation experience.', true),
  ('careers', 'International Heritage & Museum Careers', 'Verified opportunities across museums, archaeology, conservation, archives, libraries, and heritage research.', 'Heritage Careers Directory | akhiltj.in', 'Search museum jobs, conservation internships, fellowships, scholarships, FSJ, and BFD opportunities worldwide.', true),
  ('disclosures', 'Editorial & Monetisation Disclosures', 'Transparency policy covering sponsored vacancies, institutional partnerships, affiliate links, and advertising.', 'Disclosures & Transparency | akhiltj.in', 'How akhiltj.in distinguishes verified editorial listings from sponsored placements and affiliate links.', true)
ON CONFLICT (slug) DO NOTHING;
