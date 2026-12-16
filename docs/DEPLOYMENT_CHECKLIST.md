# GitHub & Vercel Deployment Checklist (`akhiltj.in`)

> **Important:** Do not change DNS records or publish to production until you have reviewed all checks and explicitly approved going live.

---

## Step 1: Create & Push GitHub Repository
1. Create a new **private** repository on GitHub (recommended: `akhiltj-platform`).
2. Add the remote and push from `C:\Users\akhil\.gemini\antigravity\scratch\akhiltj-platform`:
   ```bash
   git remote add origin https://github.com/<your-username>/akhiltj-platform.git
   git push -u origin main
   ```
3. Confirm `.github/workflows/ci.yml` passes cleanly on GitHub Actions.

---

## Step 2: Provision Supabase & Apply Migrations
1. Create a free-tier Supabase project (e.g., `akhiltj-platform` in `ap-south-1` Mumbai or preferred region).
2. Run all ordered migrations inside `supabase/migrations/`:
   - `0001_core_auth_and_roles.sql`
   - `0002_careers_and_vacancies.sql`
   - `0003_builders_and_monetisation.sql`
   - `0004_rls_and_storage.sql`
   - `0005_seed_categories_and_pages.sql`
   - `0006_vacancy_search_functions.sql`
3. Configure Supabase Auth -> **URL Configuration**:
   - Site URL: `https://akhiltj.in`
   - Redirect URLs: `https://akhiltj.in/auth/callback`
4. Create your administrator user in Supabase Auth, then run `supabase/bootstrap_super_admin.sql` in SQL Editor with your verified email.

---

## Step 3: Connect GitHub to Vercel (Single Project, Single Deployment)
1. In Vercel Dashboard, click **Add New → Project** and import your GitHub repository.
2. Leave Framework Preset as **Next.js** and Root Directory as `.` (`vercel.json` is already prepared).
3. Configure Production **Environment Variables** in Vercel Project Settings (never commit these to Git):
   - `NEXT_PUBLIC_SITE_URL` = `https://akhiltj.in`
   - `NEXT_PUBLIC_SITE_NAME` = `Akhil TJ — Heritage & Museum Careers`
   - `NEXT_PUBLIC_SUPABASE_URL` = *(from Supabase Project Settings → API)*
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` = *(from Supabase Project Settings → API)*
   - `SUPABASE_SERVICE_ROLE_KEY` = *(server-only secret from Supabase)*
   - `CRON_SECRET` = *(random 32+ char secret for `/api/cron/send-alerts`)*
   - `NEXT_PUBLIC_ENABLE_ADSENSE` = `false` *(enable only after AdSense approval)*
   - `NEXT_PUBLIC_ADSENSE_CLIENT_ID` = *(optional `ca-pub-...`)*
   - `RESEND_API_KEY` = *(optional, for email job alerts)*
   - `ALERT_FROM_EMAIL` = `Akhil TJ Careers <alerts@akhiltj.in>`

---

## Step 4: Configure Domain `akhiltj.in` (Only Upon Your Approval)
1. In Vercel Project → **Settings → Domains**, add `akhiltj.in` (and optionally `www.akhiltj.in` redirecting `308` to `akhiltj.in`).
2. Copy the **exact** `A` / `CNAME` / `TXT` verification records displayed by Vercel for your project into your domain registrar's DNS panel (never hardcode generic IP addresses).
3. Verify SSL certificate issuance and run post-deploy smoke tests:
   - `https://akhiltj.in/api/health` -> `200 OK`
   - `https://akhiltj.in/portfolio` -> `200 OK`
   - `https://akhiltj.in/admin/dashboard` (signed out) -> redirects to `/admin/login`
   - Sign in at `https://akhiltj.in/admin/login` and optionally enroll TOTP 2FA under Website Settings.
