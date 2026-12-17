import type { Metadata } from "next";
import Link from "next/link";
import { Building2, CheckCircle2, ShieldCheck } from "lucide-react";
import { EmployerSubmissionForm } from "@/components/careers/EmployerSubmissionForm";
import { SponsoredPackagesPanel } from "@/components/careers/SponsoredPackagesPanel";
import { ROUTES, SITE_URL } from "@/lib/routes";

export const metadata: Metadata = {
  title: { absolute: "Submit a job | Akhil T J" },
  description:
    "Museums, archives, libraries, universities, and conservation studios can submit jobs, internships, fellowships, scholarships, and volunteering opportunities.",
  alternates: {
    canonical: `${SITE_URL}${ROUTES.employers}`,
  },
};

export default function EmployersPage() {
  return (
    <main className="mx-auto max-w-[1440px] px-5 py-12 text-left sm:py-16">
      <div className="grid gap-10 lg:grid-cols-12">
        <aside className="space-y-6 lg:col-span-4">
          <div className="page-title-box rounded-[16px] border border-black/[0.08] p-6 shadow-xs">
            <h1 className="gallery-h2 text-[var(--text-ink)]">Submit a job</h1>
            <p className="mt-3 max-w-[65ch] text-sm leading-relaxed text-[var(--text-muted)]">
              Submit a museum, conservation, archaeology, archive, library, fellowship, or volunteer
              opportunity for review before it appears on the heritage job board.
            </p>

            <ul className="mt-5 space-y-3 border-t border-[var(--border-stone)] pt-5 text-xs leading-relaxed text-[var(--text-ink)]">
              <li className="flex items-start gap-2">
                <CheckCircle2
                  size={15}
                  className="mt-0.5 shrink-0 text-[var(--accent-forest)]"
                  aria-hidden="true"
                />
                <span>
                  <strong>Direct application links:</strong> Submissions should link directly to your
                  institution&apos;s official recruitment page.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <ShieldCheck
                  size={15}
                  className="mt-0.5 shrink-0 text-[var(--accent-forest)]"
                  aria-hidden="true"
                />
                <span>
                  <strong>Administrator review:</strong> Every submission stays pending until an
                  administrator reviews the details; see{" "}
                  <Link href={ROUTES.disclosures} className="underline">
                    Disclosures
                  </Link>
                  .
                </span>
              </li>
            </ul>
          </div>

          <div className="rounded-xl border border-[var(--border-stone)] bg-[var(--bg-stone)] p-6">
            <div className="flex items-center gap-2 text-sm font-semibold text-[var(--text-ink)]">
              <Building2 size={16} className="text-[var(--accent-bronze)]" aria-hidden="true" />
              <span>Questions about a submission</span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
              Email{" "}
              <a href="mailto:akhiltj03@gmail.com" className="underline">
                akhiltj03@gmail.com
              </a>{" "}
              to update or withdraw an institutional listing.
            </p>
          </div>
        </aside>

        <div className="lg:col-span-8">
          <EmployerSubmissionForm />
        </div>
      </div>

      <SponsoredPackagesPanel />
    </main>
  );
}
