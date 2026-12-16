import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AdminDashboardClient } from "@/components/admin/AdminDashboardClient";
import { ROUTES } from "@/lib/routes";
import { getAdminSessionContext } from "@/lib/security/admin-auth";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { CareerCategoryRow } from "@/types/database";

export const metadata: Metadata = {
  title: "Admin Dashboard",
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
  if (ctx.status !== "authorized" || !ctx.profile || !ctx.role || !ctx.userId) {
    redirect(`${ROUTES.adminLogin}?reason=forbidden`);
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    redirect(`${ROUTES.adminLogin}?reason=unconfigured`);
  }

  const [vacancies, pendingSubs, institutions, users, logs, categories] = await Promise.all([
    supabase.from("vacancies").select("id, status", { count: "exact" }),
    supabase
      .from("employer_submissions")
      .select("id", { count: "exact" })
      .eq("status", "pending"),
    supabase.from("institutions").select("id", { count: "exact" }),
    supabase.from("profiles").select("id", { count: "exact" }),
    supabase
      .from("admin_activity_logs")
      .select("id, actor_email, action, entity_type, entity_id, created_at")
      .order("created_at", { ascending: false })
      .limit(10),
    supabase.from("career_categories").select("*").order("sort_order", { ascending: true }),
  ]);

  return (
    <AdminDashboardClient
      currentUser={{
        id: ctx.userId,
        email: ctx.email ?? ctx.profile.email,
        fullName: ctx.profile.full_name,
        role: ctx.role,
        hasTotpMfa: Boolean(ctx.hasTotpMfa),
      }}
      initialOverview={{
        counts: {
          vacanciesTotal: vacancies.count ?? 0,
          publishedVacancies:
            vacancies.data?.filter((v) => v.status === "published").length ?? 0,
          pendingSubmissions: pendingSubs.count ?? 0,
          institutions: institutions.count ?? 0,
          users: users.count ?? 0,
        },
        recentLogs: logs.data ?? [],
      }}
      initialCategories={(categories.data ?? []) as CareerCategoryRow[]}
    />
  );
}
