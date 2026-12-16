import type { Metadata } from "next";
import Link from "next/link";
import { Search } from "lucide-react";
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
    <main className="mx-auto max-w-7xl px-5 py-10 sm:px-10 sm:py-16">
      {/* Masthead & Integrated Directory Search */}
      <section className="border-b border-[var(--border-stone)] pb-12">
        <div className="max-w-3xl">
          <h1 className="gallery-display text-[var(--text-ink)]">
            International heritage &amp; <em className="text-[var(--accent-bronze)]">museum</em>{" "}
            careers.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[var(--text-muted)]">
            Verified positions, fellowships, internships, scholarships, volunteering, and European
            FSJ/BFD placements across museums, conservation laboratories, archives, libraries, and
            archaeology.
          </p>
        </div>

        <search className="mt-8">
          <form
            action={ROUTES.jobs}
            method="GET"
            className="grid gap-3 border border-[var(--border-stone)] bg-[var(--bg-surface)] p-4 sm:grid-cols-12"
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
                  placeholder="Role, institution, or material..."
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
                className="min-h-[46px] w-full bg-[var(--text-ink)] px-4 py-2 text-sm font-medium text-[#fcfbf8] transition hover:bg-[var(--accent-forest)]"
              >
                Search
              </button>
            </div>
          </form>
        </search>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-[var(--text-muted)]">
          <span>Verified official links only · Zero unauthorised scraping</span>
          <div className="flex flex-wrap gap-5">
            <Link href={ROUTES.jobs} className="font-medium text-[var(--text-ink)] underline">
              Browse Full Notifications Index →
            </Link>
            <Link href={ROUTES.disclosures} className="underline hover:text-[var(--text-ink)]">
              Editorial Policy
            </Link>
          </div>
        </div>
      </section>

      {/* Editorial Index: Formats & Disciplines */}
      <section className="grid gap-12 border-b border-[var(--border-stone)] py-14 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <h2 className="gallery-h2 text-[var(--text-ink)]">Browse by Opportunity Format</h2>
          <p className="mt-2 text-sm text-[var(--text-muted)]">
            Filter active listings directly by appointment type, including FSJ Kultur and BFD
            placements.
          </p>

          <div className="mt-6 divide-y divide-[var(--border-stone)] border-y border-[var(--border-stone)]">
            {OPPORTUNITY_TYPES.map((opt, idx) => (
              <Link
                key={opt.value}
                href={`${ROUTES.jobs}?type=${opt.value}`}
                className="group flex items-baseline justify-between gap-4 py-3.5 no-underline"
              >
                <div>
                  <span className="mr-2.5 text-xs text-[var(--accent-bronze)] tabular-nums">
                    0{idx + 1}
                  </span>
                  <span className="font-editorial text-lg text-[var(--text-ink)] group-hover:text-[var(--accent-bronze)] group-hover:underline">
                    {opt.label}
                  </span>
                  <p className="mt-0.5 pl-6 text-xs text-[var(--text-muted)]">{opt.description}</p>
                </div>
                <span className="shrink-0 text-xs text-[var(--text-muted)] group-hover:text-[var(--text-ink)]">
                  →
                </span>
              </Link>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6">
          <h2 className="gallery-h2 text-[var(--text-ink)]">Eight Cultural Heritage Sectors</h2>
          <p className="mt-2 text-sm text-[var(--text-muted)]">
            Explore vacancies organized across museum curation, preservation science, and research.
          </p>

          <div className="mt-6 divide-y divide-[var(--border-stone)] border-y border-[var(--border-stone)]">
            {HERITAGE_CAREER_CATEGORIES.map((cat, idx) => (
              <Link
                key={cat.slug}
                href={`${ROUTES.jobs}?category=${cat.slug}`}
                className="group flex items-baseline justify-between gap-4 py-3.5 no-underline"
              >
                <div>
                  <span className="mr-2.5 text-xs text-[var(--accent-bronze)] tabular-nums">
                    0{idx + 1}
                  </span>
                  <span className="font-editorial text-lg text-[var(--text-ink)] group-hover:text-[var(--accent-bronze)] group-hover:underline">
                    {cat.name}
                  </span>
                  <p className="mt-0.5 pl-6 text-xs text-[var(--text-muted)]">{cat.description}</p>
                </div>
                <span className="shrink-0 text-xs text-[var(--text-muted)] group-hover:text-[var(--text-ink)]">
                  →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Asymmetric Utility Split */}
      <section className="grid border-x border-b border-[var(--border-stone)] lg:grid-cols-12">
        <div className="bg-[var(--bg-stone)] p-8 sm:p-10 lg:col-span-7">
          <h2 className="font-editorial text-2xl text-[var(--text-ink)]">
            CV, Application Letter &amp; Resource Guides
          </h2>
          <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-[var(--text-muted)]">
            Prepare tailored Academic, Museum, Conservation, or European-style CVs alongside Cover,
            Motivation, and Statement of Purpose templates with PDF export.
          </p>
          <div className="mt-6 flex flex-wrap gap-6 text-sm font-medium">
            <Link
              href={ROUTES.cvBuilder}
              className="text-[var(--text-ink)] underline decoration-[var(--accent-bronze)] underline-offset-4 hover:text-[var(--accent-bronze)]"
            >
              Open CV Builder →
            </Link>
            <Link
              href={ROUTES.letterBuilder}
              className="text-[var(--text-ink)] underline decoration-[var(--accent-bronze)] underline-offset-4 hover:text-[var(--accent-bronze)]"
            >
              Open Letter Builder →
            </Link>
            <Link
              href={ROUTES.resources}
              className="text-[var(--text-muted)] underline underline-offset-4 hover:text-[var(--text-ink)]"
            >
              Career Guides
            </Link>
          </div>
        </div>

        <div className="flex flex-col justify-between bg-[var(--accent-forest)] p-8 text-[#f6f2ea] sm:p-10 lg:col-span-5">
          <div>
            <h2 className="font-editorial text-2xl text-white">
              Institutions &amp; Candidate Alerts
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#cfd4d0]">
              Submit an official heritage opportunity for moderation, or manage your saved job
              watchlist and email notifications.
            </p>
          </div>
          <div className="mt-6 flex flex-wrap gap-5 text-sm font-medium">
            <Link
              href={ROUTES.employers}
              className="border border-white px-4 py-2 text-xs text-white transition hover:bg-white hover:text-[var(--text-ink)]"
            >
              Submit Institutional Listing
            </Link>
            <Link
              href={ROUTES.careersAccount}
              className="py-2 text-xs text-[#ebe6dc] underline underline-offset-4 hover:text-white"
            >
              Saved Jobs &amp; Alerts →
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
