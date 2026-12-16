import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AdminLoginForm } from "@/components/admin/AdminLoginForm";
import { BrandMark } from "@/components/layout/BrandLogo";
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
      <div className="mx-auto mb-6 flex max-w-md items-center justify-center gap-3">
        <BrandMark size={44} />
        <div>
          <p className="text-sm font-bold tracking-[-0.02em] text-black">akhiltj.in</p>
          <p className="text-xs text-[#64748b]">Private Administration Console</p>
        </div>
      </div>
      <AdminLoginForm
        supabaseConfigured={isSupabaseConfigured()}
        initialMfaChallenge={ctx.status === "mfa_required" || params.mfa === "required"}
        reason={params.reason}
      />
    </main>
  );
}
