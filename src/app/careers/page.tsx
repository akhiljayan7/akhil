import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Bell, BookOpen, Building2, FileText, Search, ShieldCheck } from "lucide-react";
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
    <main className="brochure-sheet px-4 py-6 sm:px-7 sm:py-8">
      <div className="grid gap-8 lg:grid-cols-12">
        {/* Main Column */}
        <div className="space-y-8 lg:col-span-8">
          <section className="border-b border-[var(--border-stone)] pb-7">
            <h1 className="font-editorial text-2xl font-bold text-[var(--accent-bronze)] sm:text-3xl">
              International Heritage Careers &amp; Notifications
            </h1>
            <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-muted)]">
              Verified vacancies, fellowships, internships, scholarships, volunteering, and FSJ/BFD
              placements across museums, conservation, archaeology, archives, and cultural heritage.
            </p>

            {/* Clean Search Form (Fixes Icon Padding + Format Column Wrapping) */}
            <search className="mt-5">
              <form
                action={ROUTES.jobs}
                method="GET"
                className="grid gap-3 rounded border border-[var(--border-strong)] bg-[var(--bg-stone)] p-3.5 sm:grid-cols-12"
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
                      placeholder="Role, conservation, institution..."
                      enterKeyHint="search"
                      className="field-control field-control--search"
                    />
                  </div>
                </div>

                <div className="sm:col-span-3">
                  <label htmlFor="hub-cat" className="visually-hidden">
                    Heritage sector
                  </label>
                  <select id="hub-cat" name="category" className="field-control">
                    <option value="all">All Sectors</option>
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
                    <option value="all">Formats</option>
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
                    className="min-h-[46px] w-full rounded bg-[var(--accent-forest)] px-3 py-2 text-sm font-semibold text-white transition hover:bg-[var(--accent-forest-hover)]"
                  >
                    Search
                  </button>
                </div>
              </form>
            </search>

            <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-[var(--text-muted)]">
              <span className="inline-flex items-center gap-1.5 font-medium text-[var(--accent-forest)]">
                <ShieldCheck size={14} aria-hidden="true" />
                <span>Verified official links only — no scraped or invented jobs</span>
              </span>
              <Link href={ROUTES.disclosures} className="underline hover:text-[var(--text-ink)]">
                Editorial &amp; Sponsorship Policy
              </Link>
            </div>
          </section>

          {/* Clean Brochure List of Opportunity Formats */}
          <section className="border-b border-[var(--border-stone)] pb-7">
            <h2 className="font-editorial text-xl font-bold text-[var(--accent-bronze)]">
              Browse by Opportunity Format
            </h2>
            <p className="mt-1.5 text-xs text-[var(--text-muted)]">
              Select a format to view active notices including European FSJ Kultur &amp; BFD roles.
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {OPPORTUNITY_TYPES.map((opt) => (
                <Link
                  key={opt.value}
                  href={`${ROUTES.jobs}?type=${opt.value}`}
                  className="group flex items-start justify-between gap-2 rounded border border-[var(--border-stone)] bg-[var(--bg-stone)]/50 p-3.5 transition hover:border-[var(--accent-forest)] hover:bg-[var(--bg-surface)]"
                >
                  <div>
                    <h3 className="text-sm font-bold text-[var(--text-ink)] group-hover:text-[var(--accent-forest)]">
                      {opt.label}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
                      {opt.description}
                    </p>
                  </div>
                  <ArrowRight
                    size={14}
                    className="mt-1 shrink-0 text-[var(--accent-bronze)]"
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>
          </section>

          {/* Eight Core Sectors */}
          <section>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-editorial text-xl font-bold text-[var(--accent-bronze)]">
                Eight Cultural Heritage Sectors
              </h2>
              <Link
                href={ROUTES.jobs}
                className="text-xs font-semibold text-[var(--accent-forest)] underline"
              >
                Open All Notifications →
              </Link>
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {HERITAGE_CAREER_CATEGORIES.map((cat) => (
                <Link
                  key={cat.slug}
                  href={`${ROUTES.jobs}?category=${cat.slug}`}
                  className="rounded border border-[var(--border-stone)] bg-[var(--bg-surface)] p-3.5 transition hover:border-[var(--accent-forest)]"
                >
                  <h3 className="text-sm font-bold text-[var(--text-ink)]">{cat.name}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
                    {cat.description}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        </div>

        {/* Right Sidebar */}
        <aside className="space-y-5 lg:col-span-4">
          <Link href={ROUTES.jobs} className="museum-notices-btn">
            <span className="flex items-center justify-between text-base font-bold">
              <span>Job Notifications Board</span>
              <Bell size={18} aria-hidden="true" />
            </span>
            <span className="mt-1 text-xs text-[#d6dbd8]">
              Search &amp; browse active vacancy circulars →
            </span>
          </Link>

          <div className="rounded border border-[var(--border-stone)] bg-[var(--bg-stone)] p-4">
            <h2 className="font-editorial text-base font-bold text-[var(--accent-bronze)]">
              Tools &amp; Services
            </h2>
            <ul className="mt-3 space-y-2.5 text-xs">
              <li>
                <Link
                  href={ROUTES.cvBuilder}
                  className="inline-flex items-center gap-1.5 font-semibold text-[var(--accent-forest)] hover:underline"
                >
                  <FileText size={14} aria-hidden="true" />
                  <span>CV Builder (4 Templates) →</span>
                </Link>
              </li>
              <li>
                <Link
                  href={ROUTES.letterBuilder}
                  className="inline-flex items-center gap-1.5 font-semibold text-[var(--accent-forest)] hover:underline"
                >
                  <FileText size={14} aria-hidden="true" />
                  <span>Application Letter Builder →</span>
                </Link>
              </li>
              <li>
                <Link
                  href={ROUTES.careersAccount}
                  className="inline-flex items-center gap-1.5 font-semibold text-[var(--accent-forest)] hover:underline"
                >
                  <Bell size={14} aria-hidden="true" />
                  <span>Saved Jobs &amp; Email Alerts →</span>
                </Link>
              </li>
              <li>
                <Link
                  href={ROUTES.resources}
                  className="inline-flex items-center gap-1.5 font-semibold text-[var(--accent-forest)] hover:underline"
                >
                  <BookOpen size={14} aria-hidden="true" />
                  <span>Career Guides &amp; Resources →</span>
                </Link>
              </li>
              <li>
                <Link
                  href={ROUTES.employers}
                  className="inline-flex items-center gap-1.5 font-semibold text-[var(--accent-forest)] hover:underline"
                >
                  <Building2 size={14} aria-hidden="true" />
                  <span>For Institutions: Submit Vacancy →</span>
                </Link>
              </li>
            </ul>
          </div>
        </aside>
      </div>
    </main>
  );
}
