import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  Building2,
  Compass,
  FileText,
  Globe,
  Layers,
  MailCheck,
  ShieldCheck,
} from "lucide-react";
import {
  HERITAGE_CAREER_CATEGORIES,
  OPPORTUNITY_TYPE_LABELS,
} from "@/data/career-categories";
import { VERIFIED_PORTFOLIO } from "@/data/verified-profile";
import { ROUTES } from "@/lib/routes";

export default function HomePage() {
  return (
    <main>
      {/* Editorial Hero */}
      <section className="border-b border-[var(--border-stone)] bg-[var(--bg-ivory)]">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-8 lg:grid-cols-12 lg:items-center lg:py-20">
          <div className="lg:col-span-7">
            <p className="font-mono-meta text-xs font-semibold tracking-widest text-[var(--accent-bronze)] uppercase">
              akhiltj.in · International Cultural Heritage Platform
            </p>
            <h1 className="editorial-h1 mt-4 font-bold text-[var(--text-ink)]">
              Curatorial Practice, Conservation &amp; Global Museum Careers
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-muted)] sm:text-lg">
              Welcome to the digital home of{" "}
              <strong className="font-semibold text-[var(--text-ink)]">
                {VERIFIED_PORTFOLIO.fullName}
              </strong>
              —Museologist, Heritage Researcher, and Individual Member of the International Council
              of Museums (ICOM). Explore verified exhibition and conservation work or navigate
              international opportunities across cultural heritage.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={ROUTES.portfolio}
                className="inline-flex items-center gap-2 rounded-md bg-[var(--accent-forest)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[var(--accent-forest-hover)]"
              >
                <span>Explore Portfolio</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link
                href={ROUTES.careers}
                className="inline-flex items-center gap-2 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-3 text-sm font-semibold text-[var(--text-ink)] transition hover:border-[var(--accent-forest)]"
              >
                <span>Heritage Careers Platform</span>
              </Link>
              <Link
                href={ROUTES.cvBuilder}
                className="inline-flex items-center gap-2 rounded-md border border-transparent px-4 py-3 text-sm font-semibold text-[var(--accent-forest)] underline decoration-[var(--accent-bronze)] underline-offset-4 hover:bg-[var(--bg-stone)]"
              >
                <span>CV &amp; Letter Builders</span>
              </Link>
            </div>

            <dl className="mt-10 grid grid-cols-2 gap-4 border-t border-[var(--border-stone)] pt-6 sm:grid-cols-4">
              <div>
                <dt className="font-mono-meta text-[11px] text-[var(--text-muted)] uppercase">
                  Academic Rank
                </dt>
                <dd className="mt-1 text-sm font-semibold text-[var(--text-ink)]">
                  MA Museology · 6th
                </dd>
              </div>
              <div>
                <dt className="font-mono-meta text-[11px] text-[var(--text-muted)] uppercase">
                  Affiliation
                </dt>
                <dd className="mt-1 text-sm font-semibold text-[var(--text-ink)]">
                  ICOM Member · Dubai 2025
                </dd>
              </div>
              <div>
                <dt className="font-mono-meta text-[11px] text-[var(--text-muted)] uppercase">
                  Current Roles
                </dt>
                <dd className="mt-1 text-sm font-semibold text-[var(--text-ink)]">
                  PAMA &amp; ASSF Conservation
                </dd>
              </div>
              <div>
                <dt className="font-mono-meta text-[11px] text-[var(--text-muted)] uppercase">
                  Museum Project
                </dt>
                <dd className="mt-1 text-sm font-semibold text-[var(--text-ink)]">
                  Vazhachal 20-Ch DPR
                </dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-5">
            <figure className="overflow-hidden rounded-xl border border-[var(--border-stone)] bg-[var(--bg-surface)] p-3 shadow-sm">
              <div className="overflow-hidden rounded-lg bg-[var(--bg-stone)]">
                <img
                  src={VERIFIED_PORTFOLIO.portraitImage}
                  alt="Akhil Thattaruparambil Jayan attending the 27th ICOM General Conference in Dubai"
                  width={640}
                  height={640}
                  fetchPriority="high"
                  className="aspect-square w-full object-cover"
                />
              </div>
              <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-[var(--text-muted)]">
                <span className="font-medium text-[var(--text-ink)]">
                  27th ICOM General Conference, Dubai
                </span>
                <span className="font-mono-meta">Nov 2025 · MEASA</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Two Pillars */}
      <section className="border-b border-[var(--border-stone)] bg-[var(--bg-stone)]/60 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="max-w-2xl">
            <p className="font-mono-meta text-xs font-semibold tracking-widest text-[var(--accent-bronze)] uppercase">
              Unified Platform Architecture
            </p>
            <h2 className="editorial-h2 mt-2 font-bold text-[var(--text-ink)]">
              One Domain, Two Interconnected Pillars
            </h2>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <article className="flex flex-col justify-between rounded-xl border border-[var(--border-stone)] bg-[var(--bg-surface)] p-7">
              <div>
                <div className="inline-flex rounded-md bg-[var(--bg-stone)] p-2.5 text-[var(--accent-forest)]">
                  <Compass size={20} aria-hidden="true" />
                </div>
                <h3 className="font-editorial mt-4 text-2xl font-bold text-[var(--text-ink)]">
                  Personal Museology Portfolio
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
                  A structured curatorial and conservation dossier covering Akhil TJ&apos;s MA
                  Museology training, exhibition leadership (<em>Uṭuppum Uṭalum</em>), Vazhachal
                  Forest Museum planning, PAMA early historic research, Deccan College and ASSF
                  internships, and ICOM engagement.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-4 border-t border-[var(--border-stone)] pt-4 text-sm font-semibold">
                <Link
                  href={ROUTES.portfolio}
                  className="inline-flex items-center gap-1.5 text-[var(--accent-forest)] hover:underline"
                >
                  <span>Open Full Portfolio</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
                <Link
                  href={`${ROUTES.portfolio}#vazhachal`}
                  className="text-[var(--text-muted)] hover:text-[var(--text-ink)] hover:underline"
                >
                  Vazhachal DPR
                </Link>
                <Link
                  href={`${ROUTES.portfolio}#exhibitions`}
                  className="text-[var(--text-muted)] hover:text-[var(--text-ink)] hover:underline"
                >
                  Exhibitions
                </Link>
              </div>
            </article>

            <article className="flex flex-col justify-between rounded-xl border border-[var(--border-stone)] bg-[var(--bg-surface)] p-7">
              <div>
                <div className="inline-flex rounded-md bg-[var(--bg-stone)] p-2.5 text-[var(--accent-forest)]">
                  <Globe size={20} aria-hidden="true" />
                </div>
                <h3 className="font-editorial mt-4 text-2xl font-bold text-[var(--text-ink)]">
                  International Heritage Careers Platform
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
                  Built directly from MA dissertation research on heritage employability: discover
                  curated global vacancies, internships, fellowships, scholarships, volunteering,
                  and FSJ/BFD placements—without scraped clutter or fabricated listings.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-4 border-t border-[var(--border-stone)] pt-4 text-sm font-semibold">
                <Link
                  href={ROUTES.jobs}
                  className="inline-flex items-center gap-1.5 text-[var(--accent-forest)] hover:underline"
                >
                  <span>Browse Opportunities</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
                <Link
                  href={ROUTES.employers}
                  className="text-[var(--text-muted)] hover:text-[var(--text-ink)] hover:underline"
                >
                  Submit a Listing
                </Link>
                <Link
                  href={ROUTES.resources}
                  className="text-[var(--text-muted)] hover:text-[var(--text-ink)] hover:underline"
                >
                  Career Guides
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Selected Verified Projects */}
      <section className="border-b border-[var(--border-stone)] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono-meta text-xs font-semibold tracking-widest text-[var(--accent-bronze)] uppercase">
                Verified Work Highlights
              </p>
              <h2 className="editorial-h2 mt-2 font-bold text-[var(--text-ink)]">
                Fieldwork, Exhibitions &amp; Conservation Practice
              </h2>
            </div>
            <Link
              href={ROUTES.portfolio}
              className="text-sm font-semibold text-[var(--accent-forest)] hover:underline"
            >
              View full dossier →
            </Link>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <article className="rounded-lg border border-[var(--border-stone)] bg-[var(--bg-surface)] p-6">
              <p className="font-mono-meta text-xs text-[var(--accent-bronze)]">
                ONGOING · THRISSUR, KERALA
              </p>
              <h3 className="font-editorial mt-2 text-xl font-bold text-[var(--text-ink)]">
                Vazhachal Forest Museum &amp; Interpretation Centre
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
                Leading a team of nine volunteers to convert an Information Centre into a natural
                history museum, authoring the proposal and a 20-chapter Detailed Project Report.
              </p>
              <Link
                href={`${ROUTES.portfolio}#vazhachal`}
                className="mt-4 inline-block text-xs font-semibold text-[var(--accent-forest)] hover:underline"
              >
                Read project profile →
              </Link>
            </article>

            <article className="rounded-lg border border-[var(--border-stone)] bg-[var(--bg-surface)] p-6">
              <p className="font-mono-meta text-xs text-[var(--accent-bronze)]">
                DEC 2024 – JAN 2026 · KALADY
              </p>
              <h3 className="font-editorial mt-2 text-xl font-bold text-[var(--text-ink)]">
                Uṭuppum Uṭalum &amp; Early Human Exhibitions
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
                Exhibition Lead for <em>Uṭuppum Uṭalum: Dressed-Up Bodies in Kerala</em> and
                independent creator of <em>Evolution of Early Human Technology &amp; Culture</em>.
              </p>
              <Link
                href={`${ROUTES.portfolio}#exhibitions`}
                className="mt-4 inline-block text-xs font-semibold text-[var(--accent-forest)] hover:underline"
              >
                Explore exhibitions →
              </Link>
            </article>

            <article className="rounded-lg border border-[var(--border-stone)] bg-[var(--bg-surface)] p-6">
              <p className="font-mono-meta text-xs text-[var(--accent-bronze)]">
                2025 – PRESENT · PUNE / BENGALURU / ERNAKULAM
              </p>
              <h3 className="font-editorial mt-2 text-xl font-bold text-[var(--text-ink)]">
                PAMA Research, ASSF &amp; Deccan College
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
                Early historic Pattanam &amp; green archaeology research at PAMA, art conservation
                internship at ASSF Bengaluru, and collections internship at Deccan College Pune.
              </p>
              <Link
                href={`${ROUTES.portfolio}#experience`}
                className="mt-4 inline-block text-xs font-semibold text-[var(--accent-forest)] hover:underline"
              >
                Inspect experience →
              </Link>
            </article>
          </div>
        </div>
      </section>

      {/* Eight Heritage Sectors */}
      <section className="border-b border-[var(--border-stone)] bg-[var(--bg-stone)]/50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="font-mono-meta text-xs font-semibold tracking-widest text-[var(--accent-bronze)] uppercase">
                Sector Coverage
              </p>
              <h2 className="editorial-h2 mt-2 font-bold text-[var(--text-ink)]">
                Eight Disciplines Across Cultural Heritage
              </h2>
              <p className="mt-2 text-sm text-[var(--text-muted)]">
                Covering {OPPORTUNITY_TYPE_LABELS.join(" · ")}.
              </p>
            </div>
            <Link
              href={ROUTES.jobs}
              className="text-sm font-semibold text-[var(--accent-forest)] hover:underline"
            >
              Open Job Directory →
            </Link>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {HERITAGE_CAREER_CATEGORIES.map((category) => (
              <Link
                key={category.slug}
                href={`${ROUTES.jobs}?category=${category.slug}`}
                className="group rounded-lg border border-[var(--border-stone)] bg-[var(--bg-surface)] p-5 transition hover:border-[var(--accent-forest)]"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-editorial text-lg font-bold text-[var(--text-ink)] group-hover:text-[var(--accent-forest)]">
                    {category.name}
                  </h3>
                  <Layers size={15} className="text-[var(--accent-bronze)]" aria-hidden="true" />
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
                  {category.description}
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {category.focusAreas.map((tag) => (
                    <span
                      key={tag}
                      className="rounded bg-[var(--bg-stone)] px-2 py-0.5 text-[11px] font-medium text-[var(--text-ink)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Candidate & Employer Tooling Preview */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-lg border border-[var(--border-stone)] bg-[var(--bg-surface)] p-6">
              <FileText size={20} className="text-[var(--accent-forest)]" aria-hidden="true" />
              <h3 className="font-editorial mt-3 text-lg font-bold">CV Builder</h3>
              <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
                Academic, Museum Professional, Conservation, and European-style templates with live
                preview and PDF export.
              </p>
              <Link
                href={ROUTES.cvBuilder}
                className="mt-4 inline-block text-xs font-semibold text-[var(--accent-forest)] hover:underline"
              >
                Open CV Builder →
              </Link>
            </div>

            <div className="rounded-lg border border-[var(--border-stone)] bg-[var(--bg-surface)] p-6">
              <MailCheck size={20} className="text-[var(--accent-forest)]" aria-hidden="true" />
              <h3 className="font-editorial mt-3 text-lg font-bold">Application Letter Builder</h3>
              <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
                Cover letters, FSJ/BFD motivation letters, Statements of Purpose, and institutional
                application emails.
              </p>
              <Link
                href={ROUTES.letterBuilder}
                className="mt-4 inline-block text-xs font-semibold text-[var(--accent-forest)] hover:underline"
              >
                Open Letter Builder →
              </Link>
            </div>

            <div className="rounded-lg border border-[var(--border-stone)] bg-[var(--bg-surface)] p-6">
              <Building2 size={20} className="text-[var(--accent-forest)]" aria-hidden="true" />
              <h3 className="font-editorial mt-3 text-lg font-bold">Employer Portal</h3>
              <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
                Museums, archives, universities, and conservation labs can submit verified
                opportunities for editorial review.
              </p>
              <Link
                href={ROUTES.employers}
                className="mt-4 inline-block text-xs font-semibold text-[var(--accent-forest)] hover:underline"
              >
                Submit Opportunity →
              </Link>
            </div>

            <div className="rounded-lg border border-[var(--border-stone)] bg-[var(--bg-surface)] p-6">
              <ShieldCheck size={20} className="text-[var(--accent-forest)]" aria-hidden="true" />
              <h3 className="font-editorial mt-3 text-lg font-bold">Editorial Integrity</h3>
              <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
                Verified official links only—no scraped junk or invented listings, with transparent
                sponsored &amp; affiliate disclosures.
              </p>
              <Link
                href={ROUTES.disclosures}
                className="mt-4 inline-block text-xs font-semibold text-[var(--accent-forest)] hover:underline"
              >
                Read Standards →
              </Link>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[var(--border-stone)] bg-[var(--bg-stone)] px-6 py-5">
            <div className="flex items-center gap-3">
              <BookOpen size={20} className="text-[var(--accent-bronze)]" aria-hidden="true" />
              <p className="text-sm text-[var(--text-ink)]">
                Looking for guidance on international museum applications, fellowships, or FSJ/BFD
                pathways?
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Link
                href={ROUTES.resources}
                className="inline-flex items-center gap-1.5 rounded-md bg-[var(--accent-forest)] px-4 py-2 text-xs font-semibold text-white hover:bg-[var(--accent-forest-hover)]"
              >
                <Briefcase size={14} aria-hidden="true" />
                <span>Explore Career Resources</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
