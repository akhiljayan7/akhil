import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AdminDashboardClient } from "@/components/admin/AdminDashboardClient";
import { getPortfolioMedia } from "@/lib/portfolio/media-repository";
import { ROUTES } from "@/lib/routes";
import { getAdminSessionContext } from "@/lib/security/admin-auth";
import { getSiteStudioConfig } from "@/lib/studio/site-studio";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { AdminActivityLogRow, CareerCategoryRow, VacancyRow } from "@/types/database";

export const metadata: Metadata = {
  title: "Admin Studio Dashboard",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const ctx = await getAdminSessionContext();

  if (ctx.status === "unconfigured") {
    redirect(`${ROUTES.adminLogin}?reason=unconfigured`);
  }
  if (ctx.status === "unauthenticated") {
    redirect(ROUTES.adminLogin);
  }
  if (ctx.status === "mfa_required") {
    redirect(`${ROUTES.adminLogin}?mfa=required`);
  }
  if (ctx.status !== "authorized" || !ctx.profile || !ctx.role) {
    redirect(`${ROUTES.adminLogin}?reason=forbidden`);
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    redirect(`${ROUTES.adminLogin}?reason=unconfigured`);
  }

  const [categoriesRes, vacanciesRes, mediaItems, studioConfig, logsRes] = await Promise.all([
    supabase
      .from("career_categories")
      .select("id, slug, name, description, sort_order, is_active")
      .eq("is_active", true)
      .order("sort_order", { ascending: true }),
    supabase
      .from("vacancies")
      .select(
        "id, slug, title, institution_name_override, category_id, opportunity_type, workplace_type, country, city, salary_text, deadline_at, is_rolling_deadline, official_apply_url, summary, description, status, published_at, created_at, updated_at"
      )
      .order("created_at", { ascending: false })
      .limit(100),
    getPortfolioMedia(),
    getSiteStudioConfig(),
    supabase
      .from("admin_activity_logs")
      .select("id, actor_email, action, entity_type, entity_id, created_at")
      .order("created_at", { ascending: false })
      .limit(20),
  ]);

  return (
    <AdminDashboardClient
      currentUser={{
        email: ctx.email ?? ctx.profile.email,
        fullName: ctx.profile.full_name,
        role: ctx.role,
      }}
      initialCategories={(categoriesRes.data ?? []) as CareerCategoryRow[]}
      initialVacancies={(vacanciesRes.data ?? []) as VacancyRow[]}
      initialMedia={mediaItems}
      initialStudio={studioConfig}
      initialLogs={(logsRes.data ?? []) as AdminActivityLogRow[]}
    />
  );
}
