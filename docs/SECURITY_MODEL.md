# Security Model — `akhiltj.in`

## Core Controls
1. **Server-Side Auth Verification:** Every protected route (`/admin/dashboard`, user saved jobs/alerts, admin API routes) verifies the user via `supabase.auth.getUser()` on the server rather than trusting client-side cookies or `getSession()`.
2. **Role Hierarchy (`app_role`):** `candidate` < `employer` < `moderator` < `admin` < `super_admin`.
3. **No Public Admin Registration:**
   - The `on_auth_user_created` database trigger always sets `role = 'candidate'`, discarding any client-supplied role metadata.
   - `/admin/login` offers login only (zero registration forms).
   - Initial Super Admin assignment happens strictly out-of-band via Supabase SQL Editor after creating the administrator account in Supabase Auth.
4. **Anti-Self-Escalation Trigger (`trg_prevent_role_self_escalation`):**
   - PostgreSQL `BEFORE UPDATE` trigger prevents **any** authenticated user (including admins and super_admins) from changing their own `role` or `is_active` column.
   - Only another active `super_admin` (or privileged SQL Editor / `service_role` maintenance) may update another user's role.
5. **Optional Two-Factor Authentication (TOTP MFA):**
   - Admins can enroll TOTP authenticator apps using Supabase Auth MFA (`aal2`). When enrolled, `/admin/dashboard` requires `aal2` assurance before granting access.
6. **Service-Role Isolation:**
   - `SUPABASE_SERVICE_ROLE_KEY` is validated solely in `src/lib/env.server.ts` (`import "server-only"`), never exposed via `NEXT_PUBLIC_`, and never bundled in client components.
7. **HTTP Security Headers:**
   - Configured in `next.config.ts`: HSTS, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, plus `X-Robots-Tag: noindex, nofollow` and `Cache-Control: no-store` on `/admin/*`.
8. **Immutable Audit Trail:**
   - `admin_activity_logs` allows `INSERT` by moderators/admins and `SELECT` by admins, with zero `UPDATE` or `DELETE` policies.
