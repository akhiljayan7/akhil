# Supabase Integration & Super Admin Bootstrap (`akhiltj.in`)

## 1. Migrations Order
Apply migrations `0001` through `0006` in `supabase/migrations/`:
1. `0001_core_auth_and_roles.sql`
2. `0002_careers_and_vacancies.sql`
3. `0003_builders_and_monetisation.sql`
4. `0004_rls_and_storage.sql`
5. `0005_seed_categories_and_pages.sql`
6. `0006_vacancy_search_functions.sql`

## 2. Authentication Redirect URLs
In Supabase Auth -> URL Configuration:
- Site URL: `https://akhiltj.in`
- Redirect URLs:
  - `https://akhiltj.in/auth/callback`
  - `http://localhost:3000/auth/callback` (local dev only)

## 3. Initial Super Admin Promotion (Zero Hardcoded Passwords)
1. Create your administrator user inside Supabase Dashboard -> Authentication -> Users (or sign up once via email confirmation).
2. Run `supabase/bootstrap_super_admin.sql` inside Supabase SQL Editor with your authorised email address.
3. Log in at `/admin/login` and optionally enroll TOTP 2FA under **Website Settings**.

## 4. Environment Variables
Populate `.env.local` (never committed to Git) and Vercel Environment Variables:
- `NEXT_PUBLIC_SITE_URL=https://akhiltj.in`
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY` (server-only)
- `CRON_SECRET` (protects `/api/cron/send-alerts`)
- `RESEND_API_KEY` (optional, for email job alert digests)
