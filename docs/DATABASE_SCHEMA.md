# Database Schema & Row Level Security — `akhiltj.in`

Migrations live in `supabase/migrations/`:
1. `0001_core_auth_and_roles.sql` — `app_role` enum, `profiles`, role-escalation guard trigger, `upgrade_candidate_to_employer` RPC, `admin_activity_logs`, `site_pages`, `site_settings`
2. `0002_careers_and_vacancies.sql` — `career_categories`, `institutions`, `vacancies` (with stored `tsvector` + GIN full-text index), `employer_submissions`, `saved_jobs`, `job_alerts`
3. `0003_builders_and_monetisation.sql` — `cv_templates`, `user_cv_documents`, `advertisements`, `affiliate_links`, `sponsored_listings`, `analytics_events`, `revenue_ledger`
4. `0004_rls_and_storage.sql` — Enables RLS on all 17 tables, defines least-privilege policies, creates `public-assets` & `private-documents` Storage buckets
5. `0005_seed_categories_and_pages.sql` — Seeds the 8 career categories, 8 builder template definitions, initial settings, and core page records (0 fake vacancies, 0 passwords)

## Storage Buckets
- `public-assets` (Public read, Admin-only write, 5 MB limit): verified portrait, museum/exhibition imagery, downloadable CV PDF if uploaded, institution logos.
- `private-documents` (Private bucket, 10 MB limit, path scoped to `<user_id>/*`): private user uploads / paid CV review files accessible only to owner and admins.
