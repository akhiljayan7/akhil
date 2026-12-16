import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Bell,
  BookOpen,
  Building2,
  FileText,
  Globe,
  Search,
  ShieldCheck,
} from "lucide-react";
import { HERITAGE_CAREER_CATEGORIES } from "@/data/career-categories";
import { OPPORTUNITY_TYPES } from "@/lib/careers/validation";
import { ROUTES } from "@/lib/routes";

export const metadata: Metadata = {
  title: "International Heritage Careers",
  description:
    "Curated international museum, archaeology, conservation, archives, libraries, creative heritage, FSJ, BFD, fellowship, and scholarship opportunities.",
};

export default function CareersHubPage() {
  return (
    <main>
      {/* Hero + Direct Directory Search */}
      <section className="border-b border-[var(--border-stone)] bg-[var(--bg-ivory)] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="max-w-3xl">
            <p className="font-mono-meta text-xs font-semibold tracking-widest text-[var(--accent-bronze)] uppercase">
              akhiltj.in/careers · Global Heritage Recruitment Platform
            </p>
            <h1 className="editorial-h1 mt-3 font-bold text-[var(--text-ink)]">
              International Opportunities in Museums, Conservation &amp; Cultural Heritage
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[var(--text-muted)]">
              Curated roles, fellowships, internships, scholarships, volunteering, and FSJ/BFD
              placements across museums, archaeology, conservation, archives, libraries, creative
              industries, and heritage research.
            </p>
          </div>

          <search className="mt-8">
            <form
              action={ROUTES.jobs}
              method="GET"
              className="grid gap-3 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-4 shadow-xs sm:grid-cols-12"
            >
              <div className="sm:col-span-5">
                <label htmlFor="hub-q" className="visually-hidden">
                  Search keywords
                </label>
                <div className="relative">
                  <Search
                    size={16}
                    className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-[var(--text-muted)]"
                    aria-hidden="true"
                  />
                  <input
                    id="hub-q"
                    name="q"
                    type="search"
                    placeholder="Role, conservation material, or institution..."
                    enterKeyHint="search"
                    className="field-control pl-9"
                  />
                </div>
              </div>

              <div className="sm:col-span-3">
                <label htmlFor="hub-cat" className="visually-hidden">
                  Heritage sector
                </label>
                <select id="hub-cat" name="category" className="field-control">
                  <option value="all">All 8 Sectors</option>
                  {HERITAGE_CAREER_CATEGORIES.map((cat) => (
                    <option key={cat.slug} value={cat.slug}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="hub-type" className="visually-hidden">
                  Opportunity type
                </label>
                <select id="hub-type" name="type" className="field-control">
                  <option value="all">All Formats</option>
                  {OPPORTUNITY_TYPES.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.shortLabel}
                    </option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-2">
                <button
                  type="submit"
                  className="min-h-[48px] w-full rounded-md bg-[var(--accent-forest)] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[var(--accent-forest-hover)]"
                >
                  Search
                </button>
              </div>
            </form>
          </search>

          <div className="mt-5 flex flex-wrap items-center gap-4 text-xs text-[var(--text-muted)]">
            <span className="inline-flex items-center gap-1.5 font-medium text-[var(--accent-forest)]">
              <ShieldCheck size={15} aria-hidden="true" />
              <span>Verified official links only — no unauthorised scraping or invented jobs</span>
            </span>
            <Link href={ROUTES.disclosures} className="underline hover:text-[var(--text-ink)]">
              Sponsorship &amp; Editorial Standards
            </Link>
          </div>
        </div>
      </section>

      {/* Opportunity Formats (incl. Internships, Fellowships, Scholarships, Volunteering, FSJ, BFD) */}
      <section className="border-b border-[var(--border-stone)] bg-[var(--bg-stone)]/50 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <h2 className="editorial-h2 font-bold text-[var(--text-ink)]">
            Browse by Opportunity Format
          </h2>
          <p className="mt-2 text-sm text-[var(--text-muted)]">
            From full-time curatorial posts and conservation fellowships to European FSJ Kultur &amp;
            BFD placements.
          </p>

          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {OPPORTUNITY_TYPES.map((opt) => (
              <Link
                key={opt.value}
                href={`${ROUTES.jobs}?type=${opt.value}`}
                className="group rounded-lg border border-[var(--border-stone)] bg-[var(--bg-surface)] p-5 transition hover:border-[var(--accent-forest)]"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-editorial text-lg font-bold text-[var(--text-ink)] group-hover:text-[var(--accent-forest)]">
                    {opt.label}
                  </h3>
                  <ArrowRight size={15} className="text-[var(--accent-bronze)]" aria-hidden="true" />
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
                  {opt.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 8 Sectors */}
      <section className="border-b border-[var(--border-stone)] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="editorial-h2 font-bold text-[var(--text-ink)]">
                Eight Core Cultural Heritage Sectors
              </h2>
            </div>
            <Link
              href={ROUTES.jobs}
              className="text-sm font-semibold text-[var(--accent-forest)] hover:underline"
            >
              Open Full Directory →
            </Link>
          </div>

          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {HERITAGE_CAREER_CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                href={`${ROUTES.jobs}?category=${cat.slug}`}
                className="rounded-lg border border-[var(--border-stone)] bg-[var(--bg-surface)] p-5 transition hover:border-[var(--accent-forest)]"
              >
                <h3 className="font-editorial text-lg font-bold text-[var(--text-ink)]">
                  {cat.name}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
                  {cat.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Action Cards: Saved Jobs & Alerts, Builders, Employers, Resources */}
      <section className="py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <article className="rounded-xl border border-[var(--border-stone)] bg-[var(--bg-surface)] p-6">
              <Bell size={20} className="text-[var(--accent-bronze)]" aria-hidden="true" />
              <h3 className="font-editorial mt-3 text-xl font-bold">Saved Jobs &amp; Alerts</h3>
              <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
                Bookmark deadlines, register a candidate account, and receive curated email alerts
                by country and heritage sector.
              </p>
              <Link
                href={ROUTES.careersAccount}
                className="mt-4 inline-block text-xs font-semibold text-[var(--accent-forest)] hover:underline"
              >
                Manage Alerts &amp; Saved Jobs →
              </Link>
            </article>

            <article className="rounded-xl border border-[var(--border-stone)] bg-[var(--bg-surface)] p-6">
              <FileText size={20} className="text-[var(--accent-forest)]" aria-hidden="true" />
              <h3 className="font-editorial mt-3 text-xl font-bold">CV &amp; Letter Builders</h3>
              <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
                Craft Academic, Museum, Conservation, or European CVs alongside Cover, Motivation,
                and SoP letters.
              </p>
              <div className="mt-4 flex flex-wrap gap-3 text-xs font-semibold">
                <Link href={ROUTES.cvBuilder} className="text-[var(--accent-forest)] hover:underline">
                  CV Builder →
                </Link>
                <Link
                  href={ROUTES.letterBuilder}
                  className="text-[var(--accent-forest)] hover:underline"
                >
                  Letter Builder →
                </Link>
              </div>
            </article>

            <article className="rounded-xl border border-[var(--border-stone)] bg-[var(--bg-surface)] p-6">
              <BookOpen size={20} className="text-[var(--accent-forest)]" aria-hidden="true" />
              <h3 className="font-editorial mt-3 text-xl font-bold">Career Resources</h3>
              <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
                International museum application guidance, FSJ/BFD overviews, conservation portfolio
                tips, and official bodies.
              </p>
              <Link
                href={ROUTES.resources}
                className="mt-4 inline-block text-xs font-semibold text-[var(--accent-forest)] hover:underline"
              >
                Explore Guides →
              </Link>
            </article>

            <article className="rounded-xl border border-[var(--border-stone)] bg-[var(--bg-surface)] p-6">
              <Building2 size={20} className="text-[var(--accent-forest)]" aria-hidden="true" />
              <h3 className="font-editorial mt-3 text-xl font-bold">For Institutions</h3>
              <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
                Submit museum, archive, university, or lab roles for moderation review or inquire
                about sponsored placements.
              </p>
              <Link
                href={ROUTES.employers}
                className="mt-4 inline-block text-xs font-semibold text-[var(--accent-forest)] hover:underline"
              >
                Employer Submission Portal →
              </Link>
            </article>
          </div>

          <div className="mt-8 flex items-center justify-between gap-4 rounded-xl border border-[var(--border-stone)] bg-[var(--bg-stone)] px-6 py-4 text-xs text-[var(--text-muted)]">
            <span className="inline-flex items-center gap-2">
              <Globe size={15} className="text-[var(--accent-forest)]" aria-hidden="true" />
              <span>
                Single-domain platform at <strong>akhiltj.in</strong> — built for transparency in
                global cultural heritage careers.
              </span>
            </span>
          </div>
        </div>
      </section>
    </main>
  );
}
