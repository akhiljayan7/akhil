# Akhil TJ Digital Platform (`akhiltj.in`)

Single-domain Next.js App Router platform unifying **Akhil Thattaruparambil Jayan's** personal museology and conservation portfolio with an international cultural heritage careers directory, CV/letter generators, and a protected administration console.

## Canonical Routes (`https://akhiltj.in`)
- `/` — Main platform homepage
- `/portfolio` — Personal museology, conservation, exhibition, research & CV dossier
- `/careers` — International Heritage Careers hub
- `/careers/jobs` & `/careers/jobs/[slug]` — Full-text & multi-facet vacancy directory
- `/careers/cv-builder` — Academic, Museum, Conservation & European CV generator
- `/careers/letter-builder` — Cover, Motivation, Statement of Purpose & Application Email builder
- `/careers/resources` — Career guides, official sector directories & disclosed affiliates
- `/careers/employers` — Moderated employer & institutional submission portal
- `/careers/account` — Candidate registration, saved jobs & email alerts
- `/disclosures` — Editorial, sponsorship, affiliate & advertising transparency policy
- `/admin/login` & `/admin/dashboard` — Protected 14-module administration dashboard

## Technology Stack
- **Framework:** Next.js 15 (App Router), React 19, TypeScript (strict)
- **Styling:** Tailwind CSS v4 + museum editorial design tokens
- **Database, Auth & Storage:** Supabase (PostgreSQL + RLS + GoTrue Auth + Storage)
- **Validation & Testing:** Zod, Vitest, ESLint, PowerShell schema/security audit
- **Hosting & CI:** Vercel + GitHub Actions

## Local Development
1. Copy `.env.example` to `.env.local` and fill in your Supabase public keys (and server-only `SUPABASE_SERVICE_ROLE_KEY` for server endpoints).
2. Install dependencies and run verification:
   ```bash
   npm install
   npm run lint
   npm run typecheck
   npm test
   npm run build
   ```
3. Start development server:
   ```bash
   npm run dev
   ```

## Security & Data Policy
- Zero hardcoded passwords or committed secrets (`.env*` and private documents are gitignored).
- Admin dashboard requires server-verified Supabase Auth (`supabase.auth.getUser()`), active `moderator`/`admin`/`super_admin` profile role, and `aal2` when TOTP MFA is enrolled.
- PostgreSQL Row Level Security and trigger `trg_prevent_role_self_escalation` prevent self-role changes and unauthorized access.
- Zero invented vacancies or unauthorised web scraping.
