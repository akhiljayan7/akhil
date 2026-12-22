import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AdminLoginForm } from "@/components/admin/AdminLoginForm";
import { isSupabaseConfigured } from "@/lib/env";
import { ROUTES } from "@/lib/routes";
import { getAdminSessionContext } from "@/lib/security/admin-auth";

export const metadata: Metadata = {
  title: "Admin Login",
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
    <main className="mx-auto flex min-h-[75dvh] max-w-6xl items-center justify-center px-4 py-12 sm:px-6">
      <AdminLoginForm
        supabaseConfigured={isSupabaseConfigured()}
        initialMfaChallenge={ctx.status === "mfa_required" || params.mfa === "required"}
        reason={params.reason}
      />
    </main>
  );
}
