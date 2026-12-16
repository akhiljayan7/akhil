import type { Metadata } from "next";
import { CandidateAccountWorkspace } from "@/components/careers/CandidateAccountWorkspace";
import type { JobAlertCriterion } from "@/lib/careers/alert-matcher";
import type { SavedJobSnapshot } from "@/lib/careers/use-saved-jobs";
import { isSupabaseConfigured } from "@/lib/env";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Saved Jobs, Email Alerts & Candidate Account",
  description:
    "Manage saved heritage vacancies, configure email job alerts, and create or sign in to a candidate account on akhiltj.in.",
};

export const dynamic = "force-dynamic";

export default async function CareersAccountPage() {
  const configured = isSupabaseConfigured();
  let initialUser: { id: string; email: string; fullName: string | null } | null = null;
  let initialCloudSavedJobs: SavedJobSnapshot[] = [];
  let initialAlerts: JobAlertCriterion[] = [];

  if (configured) {
    const supabase = await createSupabaseServerClient();
    if (supabase) {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (user) {
        const [{ data: profile }, { data: savedRows }, { data: alertRows }] =
          await Promise.all([
            supabase
              .from("profiles")
              .select("full_name, email")
              .eq("id", user.id)
              .maybeSingle(),
            supabase
              .from("saved_jobs")
              .select(
                `
                vacancy_id,
                created_at,
                vacancies (
                  id,
                  slug,
                  title,
                  institution_name_override,
                  country,
                  opportunity_type,
                  deadline_at,
                  institutions ( name )
                )
              `
              )
              .eq("user_id", user.id)
              .order("created_at", { ascending: false }),
            supabase
              .from("job_alerts")
              .select("*")
              .eq("user_id", user.id)
              .order("created_at", { ascending: false }),
          ]);

        initialUser = {
          id: user.id,
          email: profile?.email ?? user.email ?? "",
          fullName: profile?.full_name ?? null,
        };

        initialCloudSavedJobs = (savedRows ?? [])
          .filter((r) => Boolean(r.vacancies))
          .map((r) => {
            const v = r.vacancies as unknown as {
              id: string;
              slug: string;
              title: string;
              institution_name_override: string | null;
              country: string;
              opportunity_type: string;
              deadline_at: string | null;
              institutions: { name: string } | null;
            };
            return {
              id: v.id,
              slug: v.slug,
              title: v.title,
              institutionName:
                v.institutions?.name ?? v.institution_name_override ?? "Heritage Institution",
              country: v.country,
              opportunityType: v.opportunity_type,
              deadlineAt: v.deadline_at,
              savedAt: r.created_at,
            };
          });

        initialAlerts = (alertRows ?? []) as JobAlertCriterion[];
      }
    }
  }

  return (
    <main className="brochure-sheet px-4 py-6 sm:px-7 sm:py-8">
      <div className="mb-8 max-w-3xl border-b border-[var(--border-stone)] pb-6">
        <p className="font-mono-meta text-xs font-semibold tracking-widest text-[var(--accent-bronze)] uppercase">
          akhiltj.in/careers/account
        </p>
        <h1 className="editorial-h1 mt-2 font-bold text-[var(--text-ink)]">
          Candidate Workspace, Saved Jobs &amp; Alerts
        </h1>
        <p className="mt-2 text-sm text-[var(--text-muted)]">
          Track bookmarked opportunities, customize international alert digests, and register your
          candidate profile.
        </p>
      </div>

      <CandidateAccountWorkspace
        supabaseConfigured={configured}
        initialUser={initialUser}
        initialCloudSavedJobs={initialCloudSavedJobs}
        initialAlerts={initialAlerts}
      />
    </main>
  );
}
