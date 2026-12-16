# System Architecture — Akhil TJ Digital Platform (`akhiltj.in`)

## 1. Domain & Single-Deployment Topology
- **Primary & Only Domain:** `https://akhiltj.in`
- **Architecture:** Single Next.js App Router application deployed once on Vercel, backed by one Supabase project (PostgreSQL + Authentication + Storage).
- **No Second Domain:** All personal portfolio, recruitment directory, interactive builders, employer submissions, and protected admin routes live cleanly under `akhiltj.in`.

## 2. Canonical URL Map
| Path | Purpose | Access |
|---|---|---|
| `/` | Editorial platform homepage bridging Akhil TJ's museum practice & international heritage careers | Public |
| `/portfolio` | Personal museology, conservation, exhibition, research & photography portfolio | Public |
| `/careers` | International Heritage Careers hub (categories, opportunity types, featured/sponsored, alerts CTA) | Public |
| `/careers/jobs` | Full-text & multi-facet vacancy directory with deadline tracking & saved jobs | Public + User save |
| `/careers/cv-builder` | Academic, Museum, Conservation & European CV builder with live preview, copy & PDF export | Public + Saved docs (Auth) |
| `/careers/letter-builder` | Cover letter, Motivation letter, SoP & Application email builder with live preview, copy & PDF export | Public + Saved docs (Auth) |
| `/careers/resources` | Heritage career guides, FSJ/BFD overview, ICOM/conservation toolkits & disclosed affiliates | Public |
| `/careers/employers` | Institutional submission portal (moderated queue before publishing) & sponsorship options | Public / Employer |
| `/admin/login` | Private administrator login (email/password + optional TOTP MFA challenge, no public signup) | Private |
| `/admin/dashboard` | 14-module protected admin dashboard (`moderator`, `admin`, `super_admin` RBAC) | Protected (`aal2` when MFA enrolled) |
| `/disclosures` | Editorial standards, sponsored vacancy & affiliate transparency policy | Public |

## 3. Technology Stack & Cost Profile
- **Frontend & SSR/API:** Next.js 15 (App Router), React 19, TypeScript (strict), Tailwind CSS v4
- **Database, Auth & Storage:** Supabase (PostgreSQL + Row Level Security + GoTrue Auth + Storage buckets) — starts comfortably on Supabase Free Tier
- **Hosting & CDN:** Vercel Hobby/Pro single project mapped to `akhiltj.in`
- **Version Control:** GitHub private/public repository with protected `main` branch and zero committed secrets
- **Email Alerts (Stage 6/8):** Resend / SMTP provider triggered via authenticated Cron Route Handler (`CRON_SECRET`)
- **PDF Export (Stage 7):** Browser print stylesheet (`@media print` clean A4/Letter output) + client-safe structured export (zero third-party server costs)

## 4. Directory Layout
- `src/app/` — App Router pages, route handlers, and metadata routes
- `src/components/` — Editorial UI, portfolio views, careers directory, CV/letter builders, admin tables
- `src/data/` — Strictly verified portfolio facts and explicit placeholder markers
- `src/lib/` — Environment validation, Supabase SSR/browser/admin clients, RBAC, search query builders
- `src/types/` — Shared TypeScript interfaces matching PostgreSQL tables
- `supabase/migrations/` — Ordered SQL migrations (`0001`–`0005`) with triggers, RLS, storage, and seeds
- `docs/` — Architecture, database schema, security model, and verified profile inventory
- `scripts/` — Stage validation scripts and CI helpers
