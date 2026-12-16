import Link from "next/link";
import { Award, Building2, Megaphone } from "lucide-react";
import { PUBLIC_FEATURE_FLAGS } from "@/lib/feature-flags";
import { ROUTES } from "@/lib/routes";

export function SponsoredPackagesPanel() {
  if (!PUBLIC_FEATURE_FLAGS.showAdsAndSponsors) {
    return null;
  }

  return (
    <section className="mt-12 rounded-xl border border-[var(--border-stone)] bg-[var(--bg-stone)]/60 p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-stone)] pb-4">
        <div>
          <p className="font-mono-meta text-xs font-semibold tracking-widest text-[var(--accent-bronze)] uppercase">
            Institutional Visibility &amp; Partnerships
          </p>
          <h2 className="editorial-h2 mt-1 font-bold text-[var(--text-ink)]">
            Promotion Options for Cultural Institutions
          </h2>
        </div>
        <Link href={ROUTES.disclosures} className="text-xs font-semibold text-[var(--accent-forest)] underline">
          Sponsorship Standards →
        </Link>
      </div>

      <div className="mt-6 grid gap-5 md:grid-cols-3">
        <article className="rounded-lg border border-[var(--border-stone)] bg-[var(--bg-surface)] p-5">
          <Building2 size={18} className="text-[var(--accent-forest)]" aria-hidden="true" />
          <h3 className="font-editorial mt-3 text-lg font-bold">Standard Verified Listing</h3>
          <p className="mt-1 text-xs font-semibold text-[var(--accent-forest)]">Free · Moderated</p>
          <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
            Included in searchable job directory with category, country, and deadline tracking and
            direct link to your institutional portal.
          </p>
        </article>

        <article className="rounded-lg border border-[var(--accent-amber-border)] bg-[var(--bg-surface)] p-5">
          <Megaphone size={18} className="text-[var(--accent-bronze)]" aria-hidden="true" />
          <h3 className="font-editorial mt-3 text-lg font-bold">Sponsored Vacancy Highlight</h3>
          <p className="mt-1 text-xs font-semibold text-[var(--accent-bronze)]">
            Clearly Labelled · Priority Placement
          </p>
          <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
            Top-of-directory priority sorting with an explicit &ldquo;Sponsored Opportunity&rdquo;
            disclosure badge and optional sidebar showcase.
          </p>
        </article>

        <article className="rounded-lg border border-[var(--border-stone)] bg-[var(--bg-surface)] p-5">
          <Award size={18} className="text-[var(--accent-forest)]" aria-hidden="true" />
          <h3 className="font-editorial mt-3 text-lg font-bold">Institutional Partnership</h3>
          <p className="mt-1 text-xs font-semibold text-[var(--accent-forest)]">
            Universities, Museums &amp; Fellowships
          </p>
          <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
            Multi-listing cohorts, verified institutional profiles, and targeted promotion for
            international scholarships, MA programmes, and conferences.
          </p>
        </article>
      </div>
    </section>
  );
}
