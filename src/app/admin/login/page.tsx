import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AdminLoginForm } from "@/components/admin/AdminLoginForm";
import { isSupabaseConfigured } from "@/lib/env";
import { ROUTES } from "@/lib/routes";
import { getAdminSessionContext } from "@/lib/security/admin-auth";

export const metadata: Metadata = {
  title: "Administrator Sign In",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

interface AdminLoginPageProps {
  searchParams: Promise<{ mfa?: string; reason?: string }>;
}

export default async function AdminLoginPage({ searchParams }: AdminLoginPageProps) {
  const params = await searchParams;
  const ctx = await getAdminSessionContext();

  if (ctx.status === "authorized") {
    redirect(ROUTES.adminDashboard);
  }

  return (
    <main className="px-4 py-14 sm:px-8 sm:py-20">
      <AdminLoginForm
        supabaseConfigured={isSupabaseConfigured()}
        initialMfaChallenge={ctx.status === "mfa_required" || params.mfa === "required"}
        reason={params.reason}
      />
    </main>
  );
}
