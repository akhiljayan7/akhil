import Link from "next/link";
import { ArrowRight, Bell, BookOpen, Building2, FileText, Mail } from "lucide-react";
import { HERITAGE_CAREER_CATEGORIES } from "@/data/career-categories";
import { VERIFIED_PORTFOLIO } from "@/data/verified-profile";
import { ROUTES } from "@/lib/routes";

export default function HomePage() {
  return (
    <main className="brochure-sheet px-4 py-6 sm:px-7 sm:py-8">
      <div className="grid gap-8 lg:grid-cols-12">
        {/* Left / Main Brochure Column (Interactive / Museum-Style Readable Prose) */}
        <div className="space-y-8 lg:col-span-8">
          {/* Intro & Portrait */}
          <section className="border-b border-[var(--border-stone)] pb-7">
            <h1 className="font-editorial text-2xl font-bold text-[var(--accent-bronze)] sm:text-3xl">
              Museology, Heritage Conservation &amp; Cultural Careers
            </h1>

            <div className="mt-5 flex flex-col gap-5 sm:flex-row sm:items-start">
              <figure className="w-full shrink-0 sm:w-48">
                <div className="overflow-hidden rounded border border-[var(--border-strong)] bg-[var(--bg-stone)] p-1">
                  <img
                    src={VERIFIED_PORTFOLIO.portraitImage}
                    alt="Akhil Thattaruparambil Jayan attending the 27th ICOM General Conference in Dubai"
                    width={420}
                    height={420}
                    fetchPriority="high"
                    className="aspect-square w-full object-cover"
                  />
                </div>
                <figcaption className="mt-1.5 text-[11px] leading-snug text-[var(--text-muted)]">
                  27th ICOM General Conference, Dubai (Nov 2025)
                </figcaption>
              </figure>

              <div className="space-y-3 text-sm leading-relaxed text-[var(--text-ink)]">
                <p>
                  Welcome to the official digital platform of{" "}
                  <strong>{VERIFIED_PORTFOLIO.fullName}</strong> —{" "}
                  <span className="text-[var(--text-muted)]">
                    Museologist, Heritage Researcher, and Individual Member of the International
                    Council of Museums (ICOM).
                  </span>
                </p>
                <p>
                  Holding an <strong>MA in Museology (6th Rank)</strong> from Assam University
                  alongside a Postgraduate Diploma in Heritage Studies, Akhil works across museum
                  planning, conservation documentation, manuscript preservation with{" "}
                  <strong>Acharya Shanti Sagar Foundation (ASSF)</strong>, and curatorial research
                  at <strong>PAMA Institute</strong>.
                </p>
                <div className="flex flex-wrap gap-3 pt-1">
                  <Link
                    href={ROUTES.portfolio}
                    className="inline-flex items-center gap-1.5 rounded bg-[var(--accent-forest)] px-4 py-2 text-xs font-semibold text-white hover:bg-[var(--accent-forest-hover)]"
                  >
                    <span>Read Full Portfolio</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                  <Link
                    href={`${ROUTES.portfolio}#cv-download`}
                    className="inline-flex items-center gap-1.5 rounded border border-[var(--border-strong)] bg-[var(--bg-stone)] px-4 py-2 text-xs font-semibold text-[var(--text-ink)] hover:border-[var(--accent-forest)]"
                  >
                    <span>Inspect &amp; Print CV</span>
                  </Link>
                </div>
              </div>
            </div>
          </section>

          {/* Verified Museum & Conservation Highlights (Clean Brochure Style) */}
          <section className="border-b border-[var(--border-stone)] pb-7">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-editorial text-xl font-bold text-[var(--accent-bronze)]">
                Museum, Conservation &amp; Research Contributions
              </h2>
              <Link
                href={ROUTES.portfolio}
                className="text-xs font-semibold text-[var(--accent-forest)] underline"
              >
                Full Dossier →
              </Link>
            </div>

            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[var(--text-ink)]">
              <li className="border-l-2 border-[var(--accent-bronze)] pl-3">
                <strong>Vazhachal Forest Museum &amp; Interpretation Centre:</strong> Detailed
                Project Report (DPR) lead covering planning, exhibition narratives, visitor flow,
                and spatial design across 20 structured chapters.
              </li>
              <li className="border-l-2 border-[var(--accent-bronze)] pl-3">
                <strong>PAMA &amp; Exhibition Curatorial Practice:</strong> Contributing researcher
                and exhibition contributor on Kerala’s material culture (<em>Uṭuppum Uṭalum</em>) and
                conservation outreach with Deccan College &amp; ASSF.
              </li>
              <li className="border-l-2 border-[var(--accent-bronze)] pl-3">
                <strong>27th ICOM General Conference (Dubai 2025):</strong> Represented emerging
                museum practice as an ICOM Individual Member engaging global museum networks.
              </li>
            </ul>
          </section>

          {/* Clean 8 Heritage Career Sectors Directory Index */}
          <section>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-editorial text-xl font-bold text-[var(--accent-bronze)]">
                International Cultural Heritage Careers
              </h2>
              <Link
                href={ROUTES.careers}
                className="text-xs font-semibold text-[var(--accent-forest)] underline"
              >
                Careers Hub →
              </Link>
            </div>
            <p className="mt-2 text-sm text-[var(--text-muted)]">
              Verified international jobs, internships, fellowships, scholarships, volunteering,
              and European FSJ/BFD placements across eight core disciplines:
            </p>

            <div className="mt-4 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
              {HERITAGE_CAREER_CATEGORIES.map((cat) => (
                <div
                  key={cat.slug}
                  className="border-b border-[var(--border-stone)] pb-2 text-sm"
                >
                  <Link
                    href={`${ROUTES.jobs}?category=${cat.slug}`}
                    className="font-semibold text-[var(--accent-forest)] hover:underline"
                  >
                    {cat.name}
                  </Link>
                  <p className="mt-0.5 text-xs text-[var(--text-muted)]">{cat.description}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Right Sidebar (Modeled After museumkeralam.org Right Rail) */}
        <aside className="space-y-6 lg:col-span-4">
          {/* Prominent Dark Notifications Button */}
          <div>
            <Link href={ROUTES.jobs} className="museum-notices-btn">
              <span className="flex items-center justify-between text-base font-bold">
                <span>Job Notifications</span>
                <Bell size={18} aria-hidden="true" />
              </span>
              <span className="mt-1 text-xs text-[#d6dbd8]">
                View Open Calls, Fellowships &amp; Vacancies →
              </span>
            </Link>
          </div>

          {/* Career Preparation Tools Block */}
          <div className="rounded border border-[var(--border-stone)] bg-[var(--bg-stone)] p-4">
            <h2 className="font-editorial text-base font-bold text-[var(--accent-bronze)]">
              CV &amp; Letter Builders
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-muted)]">
              Prepare tailored Academic, Museum, Conservation, or European CVs and application
              letters with live preview and PDF export.
            </p>
            <ul className="mt-3 space-y-2 text-xs font-semibold">
              <li>
                <Link
                  href={ROUTES.cvBuilder}
                  className="inline-flex items-center gap-1.5 text-[var(--accent-forest)] hover:underline"
                >
                  <FileText size={14} aria-hidden="true" />
                  <span>Open CV Builder →</span>
                </Link>
              </li>
              <li>
                <Link
                  href={ROUTES.letterBuilder}
                  className="inline-flex items-center gap-1.5 text-[var(--accent-forest)] hover:underline"
                >
                  <FileText size={14} aria-hidden="true" />
                  <span>Open Letter &amp; SoP Builder →</span>
                </Link>
              </li>
              <li>
                <Link
                  href={ROUTES.resources}
                  className="inline-flex items-center gap-1.5 text-[var(--accent-forest)] hover:underline"
                >
                  <BookOpen size={14} aria-hidden="true" />
                  <span>Career Guides &amp; Directories →</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* For Institutions & Candidates Block */}
          <div className="rounded border border-[var(--border-stone)] bg-[var(--bg-surface)] p-4">
            <h2 className="font-editorial text-base font-bold text-[var(--accent-bronze)]">
              Directory &amp; Alerts
            </h2>
            <dl className="mt-2.5 space-y-2.5 text-xs">
              <div>
                <dt className="font-semibold text-[var(--text-ink)]">Candidate Watchlist</dt>
                <dd className="text-[var(--text-muted)]">
                  Bookmark deadlines &amp; subscribe for weekly email alerts.{" "}
                  <Link
                    href={ROUTES.careersAccount}
                    className="font-semibold text-[var(--accent-forest)] underline"
                  >
                    Account →
                  </Link>
                </dd>
              </div>
              <div className="border-t border-[var(--border-stone)] pt-2.5">
                <dt className="font-semibold text-[var(--text-ink)]">Post a Vacancy</dt>
                <dd className="text-[var(--text-muted)]">
                  Museums, universities &amp; labs can submit verified calls for review.{" "}
                  <Link
                    href={ROUTES.employers}
                    className="inline-flex items-center gap-1 font-semibold text-[var(--accent-forest)] underline"
                  >
                    <Building2 size={12} aria-hidden="true" />
                    <span>Submit →</span>
                  </Link>
                </dd>
              </div>
            </dl>
          </div>

          {/* Compact Contact Information Block (Echoing Visiting Info Box) */}
          <div className="rounded border border-[var(--border-stone)] bg-[var(--bg-stone)]/70 p-4">
            <h2 className="font-editorial text-base font-bold text-[var(--accent-bronze)]">
              Contact &amp; Inquiries
            </h2>
            <div className="mt-2 space-y-1.5 text-xs text-[var(--text-muted)]">
              <p className="font-semibold text-[var(--text-ink)]">
                {VERIFIED_PORTFOLIO.fullName}
              </p>
              <p>{VERIFIED_PORTFOLIO.location}</p>
              <p>
                <a
                  href={`mailto:${VERIFIED_PORTFOLIO.contact.email}`}
                  className="inline-flex items-center gap-1.5 font-semibold text-[var(--accent-forest)] underline"
                >
                  <Mail size={13} aria-hidden="true" />
                  <span>{VERIFIED_PORTFOLIO.contact.email}</span>
                </a>
              </p>
              <p className="pt-1 text-[11px]">
                <Link href={`${ROUTES.portfolio}#contact`} className="underline">
                  Full Contact Details →
                </Link>
              </p>
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}
