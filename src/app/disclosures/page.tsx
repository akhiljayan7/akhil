import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { ROUTES } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Sponsored, Advertising & Affiliate Disclosures",
  description:
    "Transparency policy explaining editorial independence, sponsored vacancy placements, institutional partnerships, affiliate links, Google AdSense, and paid CV review services on akhiltj.in.",
};

export default function DisclosuresPage() {
  return (
    <main className="brochure-sheet px-4 py-6 sm:px-7 sm:py-8">
      <header className="border-b border-[var(--border-stone)] pb-6">
        <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest text-[var(--accent-bronze)] uppercase">
          <ShieldCheck size={15} aria-hidden="true" />
          <span>akhiltj.in/disclosures</span>
        </div>
        <h1 className="editorial-h1 mt-2 font-bold text-[var(--text-ink)]">
          Editorial &amp; Monetisation Disclosures
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[var(--text-muted)]">
          To sustain an independent international resource for museum, conservation, and heritage
          professionals while keeping core opportunities free for candidates,{" "}
          <strong>akhiltj.in</strong> separates editorial listings from sponsored placements and
          commercial services.
        </p>
      </header>

      <div className="mt-8 space-y-6">
        <section className="rounded-xl border border-[var(--border-stone)] bg-[var(--bg-surface)] p-6">
          <h2 className="font-editorial text-xl font-bold">
            1. Verified Listings &amp; Zero Unauthorised Scraping
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
            Every role, internship, fellowship, scholarship, FSJ, or BFD listing on{" "}
            <Link href={ROUTES.jobs} className="underline">
              akhiltj.in/careers/jobs
            </Link>{" "}
            is manually verified or submitted through our moderated{" "}
            <Link href={ROUTES.employers} className="underline">
              Employer Portal
            </Link>
            . We never fabricate placeholder vacancies or scrape third-party platforms without
            permission.
          </p>
        </section>

        <section className="rounded-xl border border-[var(--border-stone)] bg-[var(--bg-surface)] p-6">
          <h2 className="font-editorial text-xl font-bold">
            2. Sponsored Vacancy Listings &amp; Institutional Partnerships
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
            Museums, universities, archives, and cultural organisations may sponsor visibility for
            verified opportunities or partner on cohort campaigns. All promoted listings carry a
            clear <strong>Sponsored Opportunity</strong> or <strong>Sponsored Advertisement</strong>{" "}
            label. Payment never waives editorial authenticity checks.
          </p>
        </section>

        <section className="rounded-xl border border-[var(--border-stone)] bg-[var(--bg-surface)] p-6">
          <h2 className="font-editorial text-xl font-bold">3. Affiliate Marketing Disclosure</h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
            Selected links to museology books, archival conservation supplies, and study toolkits
            on{" "}
            <Link href={ROUTES.resources} className="underline">
              Career Resources
            </Link>{" "}
            route through <code>akhiltj.in/go/…</code> and may earn a small affiliate commission at
            zero additional cost to you. Affiliate links are always labelled in plain language and
            marked <code>rel=&quot;sponsored nofollow&quot;</code>.
          </p>
        </section>

        <section className="rounded-xl border border-[var(--border-stone)] bg-[var(--bg-surface)] p-6">
          <h2 className="font-editorial text-xl font-bold">
            4. Google AdSense &amp; Ad-Free Portfolio Commitment
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
            Display advertisements (managed via Google AdSense or direct cultural sponsors) are
            confined to designated Careers pages and clearly labelled as{" "}
            <strong>Advertisement</strong>. Akhil TJ&apos;s personal{" "}
            <Link href={ROUTES.portfolio} className="underline">
              Portfolio
            </Link>{" "}
            remains completely free of display advertisements.
          </p>
        </section>

        <section className="rounded-xl border border-[var(--border-stone)] bg-[var(--bg-surface)] p-6">
          <h2 className="font-editorial text-xl font-bold">
            5. Premium CV Templates &amp; Paid Review Services
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
            Core Academic, Museum, Conservation, and European CV and Letter tools are freely
            accessible. Optional premium template packs and individual CV/Statement reviews are
            offered transparently as paid professional services via{" "}
            <Link href={ROUTES.cvBuilder} className="underline">
              akhiltj.in/careers/cv-builder
            </Link>
            .
          </p>
        </section>
      </div>
    </main>
  );
}
