import Link from "next/link";
import { HERITAGE_CAREER_CATEGORIES } from "@/data/career-categories";
import { VERIFIED_PORTFOLIO } from "@/data/verified-profile";
import { ROUTES } from "@/lib/routes";

export default function HomePage() {
  return (
    <main>
      {/* Band 1: Asymmetric Editorial Hero */}
      <section className="mx-auto max-w-7xl px-5 pt-10 pb-14 sm:px-10 lg:pt-14 lg:pb-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-7">
            <h1 className="gallery-display text-[var(--text-ink)]">
              Curatorial practice, <em className="text-[var(--accent-bronze)]">conservation</em>,
              and an open index for museum careers.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[var(--text-muted)] sm:text-lg">
              Digital monograph of{" "}
              <strong className="font-semibold text-[var(--text-ink)]">
                {VERIFIED_PORTFOLIO.fullName}
              </strong>{" "}
              — Museologist, Heritage Researcher, and Individual Member of ICOM — uniting verified
              conservation and exhibition work with curated cultural heritage opportunities across
              the globe.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href={ROUTES.portfolio}
                className="inline-flex min-h-[46px] items-center bg-[var(--text-ink)] px-6 py-3 text-sm font-medium text-[#fcfbf8] transition hover:bg-[var(--accent-forest)]"
              >
                Explore Portfolio
              </Link>
              <Link
                href={ROUTES.jobs}
                className="inline-flex min-h-[46px] items-center border border-[var(--text-ink)] bg-transparent px-6 py-3 text-sm font-medium text-[var(--text-ink)] transition hover:bg-[var(--text-ink)] hover:text-[#fcfbf8]"
              >
                Job Notifications →
              </Link>
              <Link
                href={ROUTES.cvBuilder}
                className="px-2 py-2 text-sm font-medium text-[var(--accent-bronze)] underline decoration-[var(--border-strong)] underline-offset-4 hover:text-[var(--text-ink)]"
              >
                CV &amp; Letter Builders
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <figure className="relative">
              <div className="overflow-hidden bg-[var(--bg-stone)]">
                <img
                  src={VERIFIED_PORTFOLIO.portraitImage}
                  alt="Akhil Thattaruparambil Jayan attending the 27th ICOM General Conference in Dubai"
                  width={640}
                  height={720}
                  fetchPriority="high"
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>
              <figcaption className="mt-3 flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--border-stone)] pb-2.5 text-xs text-[var(--text-muted)]">
                <span className="font-medium text-[var(--text-ink)]">
                  27th ICOM General Conference, Dubai
                </span>
                <span className="tabular-nums">November 2025 · MEASA</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Band 2: Unboxed Architectural Fact Ledger */}
      <section className="border-y border-[var(--border-stone)] bg-[var(--bg-surface)]">
        <div className="mx-auto grid max-w-7xl divide-y divide-[var(--border-stone)] sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
          <div className="px-5 py-6 sm:px-8">
            <p className="text-xs text-[var(--accent-bronze)]">01 · Academic Training</p>
            <p className="mt-1.5 font-editorial text-lg text-[var(--text-ink)]">
              MA Museology · 6th Rank
            </p>
          </div>
          <div className="px-5 py-6 sm:px-8">
            <p className="text-xs text-[var(--accent-bronze)]">02 · Council Affiliation</p>
            <p className="mt-1.5 font-editorial text-lg text-[var(--text-ink)]">
              ICOM Individual Member
            </p>
          </div>
          <div className="px-5 py-6 sm:px-8">
            <p className="text-xs text-[var(--accent-bronze)]">03 · Conservation Work</p>
            <p className="mt-1.5 font-editorial text-lg text-[var(--text-ink)]">
              PAMA &amp; ASSF Conservation
            </p>
          </div>
          <div className="px-5 py-6 sm:px-8">
            <p className="text-xs text-[var(--accent-bronze)]">04 · Museum Planning</p>
            <p className="mt-1.5 font-editorial text-lg text-[var(--text-ink)]">
              Vazhachal 20-Chapter DPR
            </p>
          </div>
        </div>
      </section>

      {/* Band 3: Exhibition & Practice Highlights on Raw Linen */}
      <section className="border-b border-[var(--border-stone)] bg-[var(--bg-stone)] py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-10">
          <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[var(--border-strong)] pb-4">
            <h2 className="gallery-h2 text-[var(--text-ink)]">
              Selected Museum &amp; Conservation Practice
            </h2>
            <Link
              href={ROUTES.portfolio}
              className="text-sm font-medium text-[var(--text-ink)] underline decoration-[var(--accent-bronze)] underline-offset-4 hover:text-[var(--accent-bronze)]"
            >
              Read Full Monograph →
            </Link>
          </div>

          <div className="mt-8 grid gap-8 md:grid-cols-3 md:gap-0 md:divide-x md:divide-[var(--border-stone)]">
            <article className="md:pr-8">
              <p className="catalogue-num">01</p>
              <h3 className="mt-4 font-editorial text-xl text-[var(--text-ink)]">
                Vazhachal Forest Museum &amp; Interpretation Centre
              </h3>
              <p className="mt-1.5 text-xs text-[var(--accent-bronze)]">
                Detailed Project Report Lead · Thrissur, Kerala
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
                Led structural planning, exhibition storyline architecture, spatial visitor flow,
                and curatorial documentation across a comprehensive 20-chapter museum report.
              </p>
            </article>

            <article className="md:px-8">
              <p className="catalogue-num">02</p>
              <h3 className="mt-4 font-editorial text-xl text-[var(--text-ink)]">
                <em>Uṭuppum Uṭalum</em> &amp; PAMA Research
              </h3>
              <p className="mt-1.5 text-xs text-[var(--accent-bronze)]">
                Exhibition Practice · Kerala Material Culture
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
                Curatorial research, documentation, and regional gallery collaboration bridging
                textile heritage, indigenous material culture, and contemporary exhibition design.
              </p>
            </article>

            <article className="md:pl-8">
              <p className="catalogue-num">03</p>
              <h3 className="mt-4 font-editorial text-xl text-[var(--text-ink)]">
                ASSF &amp; Deccan College Conservation
              </h3>
              <p className="mt-1.5 text-xs text-[var(--accent-bronze)]">
                Manuscript Preservation &amp; Archaeological Studies
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
                Hands-on preventive care, condition recording, and interdisciplinary training in
                historic manuscripts and archaeological assemblages.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Band 4: Architectural 50/50 Split — Notifications Callout + 8 Heritage Sectors */}
      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-10 lg:py-20">
        <div className="grid border border-[var(--border-stone)] lg:grid-cols-12">
          {/* Dark Contrast Gallery Column */}
          <div className="flex flex-col justify-between bg-[var(--accent-forest)] p-8 text-[#f6f2ea] sm:p-12 lg:col-span-5">
            <div>
              <p className="text-xs tracking-widest text-[#d4a59a] uppercase">
                International Recruitment Index
              </p>
              <h2 className="mt-3 font-editorial text-3xl leading-tight font-normal text-white">
                Open calls &amp; heritage job notifications
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#cfd4d0]">
                Curated vacancies, conservation fellowships, internships, scholarships,
                volunteering, and European FSJ/BFD placements — published directly from verified
                institutional circulars with zero automated scraping.
              </p>
            </div>

            <div className="mt-10 space-y-4">
              <Link
                href={ROUTES.jobs}
                className="inline-flex min-h-[46px] w-full items-center justify-between border border-[#f6f2ea] px-5 py-3 text-sm font-medium text-white transition hover:bg-white hover:text-[var(--text-ink)]"
              >
                <span>Open Job Notifications</span>
                <span>→</span>
              </Link>
              <div className="flex flex-wrap gap-5 pt-2 text-xs text-[#cfd4d0]">
                <Link href={ROUTES.employers} className="underline underline-offset-4 hover:text-white">
                  Submit a Vacancy
                </Link>
                <Link
                  href={ROUTES.careersAccount}
                  className="underline underline-offset-4 hover:text-white"
                >
                  Saved Jobs &amp; Alerts
                </Link>
              </div>
            </div>
          </div>

          {/* Open Typographic Index of 8 Sectors + Builders */}
          <div className="bg-[var(--bg-surface)] p-8 sm:p-12 lg:col-span-7">
            <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-[var(--border-stone)] pb-4">
              <h3 className="font-editorial text-2xl text-[var(--text-ink)]">
                Eight Disciplines Covered
              </h3>
              <Link
                href={ROUTES.careers}
                className="text-xs font-medium text-[var(--accent-bronze)] underline underline-offset-4 hover:text-[var(--text-ink)]"
              >
                Careers Hub →
              </Link>
            </div>

            <div className="mt-4 grid gap-x-8 sm:grid-cols-2">
              {HERITAGE_CAREER_CATEGORIES.map((cat, idx) => (
                <Link
                  key={cat.slug}
                  href={`${ROUTES.jobs}?category=${cat.slug}`}
                  className="group flex items-baseline justify-between border-b border-[var(--border-stone)] py-3.5 text-sm no-underline"
                >
                  <span>
                    <span className="mr-2.5 text-xs text-[var(--accent-bronze)] tabular-nums">
                      0{idx + 1}
                    </span>
                    <span className="font-medium text-[var(--text-ink)] group-hover:text-[var(--accent-bronze)] group-hover:underline">
                      {cat.name}
                    </span>
                  </span>
                  <span className="text-xs text-[var(--text-muted)] group-hover:text-[var(--text-ink)]">
                    →
                  </span>
                </Link>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-6 border-t border-[var(--border-stone)] pt-6 text-sm">
              <Link
                href={ROUTES.cvBuilder}
                className="font-medium text-[var(--text-ink)] underline decoration-[var(--accent-bronze)] underline-offset-4 hover:text-[var(--accent-bronze)]"
              >
                Academic &amp; Museum CV Builder
              </Link>
              <Link
                href={ROUTES.letterBuilder}
                className="font-medium text-[var(--text-ink)] underline decoration-[var(--accent-bronze)] underline-offset-4 hover:text-[var(--accent-bronze)]"
              >
                Letter &amp; SoP Builder
              </Link>
              <Link
                href={ROUTES.resources}
                className="font-medium text-[var(--text-muted)] underline underline-offset-4 hover:text-[var(--text-ink)]"
              >
                Career Guides
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
