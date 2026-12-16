import type { Metadata } from "next";
import Link from "next/link";
import { Building2, CheckCircle2, ShieldCheck } from "lucide-react";
import { EmployerSubmissionForm } from "@/components/careers/EmployerSubmissionForm";
import { SponsoredPackagesPanel } from "@/components/careers/SponsoredPackagesPanel";
import { ROUTES } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Employer Portal — Submit Verified Opportunities",
  description:
    "Museums, archives, libraries, universities, and conservation studios can submit verified jobs, internships, fellowships, FSJ, and BFD opportunities.",
};

export default function EmployersPage() {
  return (
    <main className="brochure-sheet px-4 py-6 sm:px-7 sm:py-8">
      <div className="grid gap-10 lg:grid-cols-12">
        <aside className="space-y-6 lg:col-span-4">
          <div className="rounded-xl border border-[var(--border-stone)] bg-[var(--bg-surface)] p-6">
            <p className="font-mono-meta text-xs font-semibold tracking-widest text-[var(--accent-bronze)] uppercase">
              akhiltj.in/careers/employers
            </p>
            <h1 className="editorial-h2 mt-2 font-bold text-[var(--text-ink)]">
              Employer &amp; Institutional Portal
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
              Reach qualified museologists, conservators, archaeologists, archivists, and heritage
              researchers globally.
            </p>

            <ul className="mt-5 space-y-3 border-t border-[var(--border-stone)] pt-5 text-xs leading-relaxed text-[var(--text-ink)]">
              <li className="flex items-start gap-2">
                <CheckCircle2
                  size={15}
                  className="mt-0.5 shrink-0 text-[var(--accent-forest)]"
                  aria-hidden="true"
                />
                <span>
                  <strong>Standard Verified Listings:</strong> Reviewed by an administrator and
                  linked directly to your institution&apos;s official application URL.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2
                  size={15}
                  className="mt-0.5 shrink-0 text-[var(--accent-forest)]"
                  aria-hidden="true"
                />
                <span>
                  <strong>Sponsored Placements:</strong> Optional highlighted visibility with
                  explicit sponsorship labelling under our{" "}
                  <Link href={ROUTES.disclosures} className="underline">
                    Disclosures Policy
                  </Link>
                  .
                </span>
              </li>
              <li className="flex items-start gap-2">
                <ShieldCheck
                  size={15}
                  className="mt-0.5 shrink-0 text-[var(--accent-forest)]"
                  aria-hidden="true"
                />
                <span>
                  <strong>Moderation Guarantee:</strong> Every submission stays pending until
                  verified for authenticity.
                </span>
              </li>
            </ul>
          </div>

          <div className="rounded-xl border border-[var(--border-stone)] bg-[var(--bg-stone)] p-6">
            <div className="flex items-center gap-2 text-sm font-semibold text-[var(--text-ink)]">
              <Building2 size={16} className="text-[var(--accent-bronze)]" aria-hidden="true" />
              <span>Institutional Partnerships</span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
              For recurring university, museum-network, or fellowship cohort campaigns, contact{" "}
              <a href="mailto:akhiltj03@gmail.com" className="underline">
                akhiltj03@gmail.com
              </a>
              .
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
