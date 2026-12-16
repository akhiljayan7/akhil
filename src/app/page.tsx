import Link from "next/link";
import { Bell, FileText, PenLine, Search, ShieldCheck } from "lucide-react";
import { AtmosphereQuickStrip } from "@/components/layout/AtmosphericEffects";
import { AdSlotBanner } from "@/components/monetisation/AdSlotBanner";
import { HERITAGE_CAREER_CATEGORIES } from "@/data/career-categories";
import { VERIFIED_PORTFOLIO } from "@/data/verified-profile";
import { PUBLIC_FEATURE_FLAGS } from "@/lib/feature-flags";
import { getSitePageContent } from "@/lib/monetisation/repository";
import { ROUTES } from "@/lib/routes";

export const dynamic = "force-dynamic";

const SMALL_FOCUS_AREAS = [
  {
    label: "Museum planning",
    href: `${ROUTES.portfolio}#vazhachal`,
    chipClass: "border-emerald-500/30 bg-emerald-50 text-emerald-950 hover:bg-emerald-100",
  },
  {
    label: "Manuscript conservation",
    href: `${ROUTES.portfolio}#assf-manuscripts`,
    chipClass: "border-amber-500/35 bg-amber-50 text-amber-950 hover:bg-amber-100",
  },
  {
    label: "Exhibitions",
    href: `${ROUTES.portfolio}#exhibitions`,
    chipClass: "border-rose-500/30 bg-rose-50 text-rose-950 hover:bg-rose-100",
  },
  {
    label: "CV and letter tools",
    href: ROUTES.cvBuilder,
    chipClass: "border-violet-500/30 bg-violet-50 text-violet-950 hover:bg-violet-100",
  },
];

const BASE_VISUAL_PLATES = [
  {
    title: "Vazhachal Forest Museum",
    tag: "Ecological interpretation",
    href: `${ROUTES.portfolio}#vazhachal`,
    image: "/images/hero-vazhachal-rainforest.jpg",
    alt: "Rainforest walkway leading toward a waterfall inside a tropical canopy",
    accentBar: "from-emerald-600 to-teal-500",
  },
  {
    title: "Manuscript conservation",
    tag: "Conservation practice",
    href: `${ROUTES.portfolio}#assf-manuscripts`,
    image: "/images/conservation-manuscripts-studio.jpg",
    alt: "Palm-leaf manuscripts arranged with pigments, brushes, and a magnifying glass on a studio desk",
    accentBar: "from-amber-600 to-orange-500",
  },
  {
    title: "Museum exhibitions",
    tag: "Exhibitions and ICOM",
    href: `${ROUTES.portfolio}#exhibitions`,
    image: "/images/heritage-museum-gallery.jpg",
    alt: "Museum gallery hall with arched passages and illuminated display cases",
    accentBar: "from-rose-600 to-pink-500",
  },
];

const JOBS_VISUAL_PLATE = {
  title: "International Heritage Jobs",
  tag: "Verified Sector Calls",
  href: ROUTES.jobs,
  image: "/images/kerala-monsoon-courtyard.jpg",
  alt: "Traditional courtyard architecture lit by oil lamps under dusk rain",
  accentBar: "from-indigo-600 to-cyan-500",
};

const HERITAGE_VISUAL_PLATES = PUBLIC_FEATURE_FLAGS.showHomepageJobsAndSearch
  ? [...BASE_VISUAL_PLATES, JOBS_VISUAL_PLATE]
  : BASE_VISUAL_PLATES;

export default async function HomePage() {
  const homeCopy = await getSitePageContent("home");
  const heroHeadline =
    homeCopy.title && !homeCopy.title.includes("—")
      ? homeCopy.title
      : "I am Akhil T J, a museologist and heritage professional.";
  const heroSubtitle =
    homeCopy.subtitle ??
    "Inside this website: my verified portfolio, international heritage job notifications, and free CV and application letter builders.";

  return (
    <main className="relative">
      {/* 1. Colorful Hero: Brief Intro, Atmosphere Controls & Compact Name Tag */}
      <section className="mx-auto max-w-[1440px] px-5 pt-8 pb-10 sm:pt-12 sm:pb-14">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-8">
            <h1 className="studio-statement scene-hero-text">
              {heroHeadline}{" "}
              <span className="scene-hero-sub">{heroSubtitle}</span>
            </h1>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <AtmosphereQuickStrip />
            </div>

            {/* First Search Option Above the Fold (behind feature flag, off by default) */}
            {PUBLIC_FEATURE_FLAGS.showHomepageJobsAndSearch ? (
              <search className="mt-6 max-w-3xl">
                <form
                  action={ROUTES.jobs}
                  method="GET"
                  className="colourful-card grid gap-2.5 rounded-[16px] p-2.5 sm:grid-cols-12 sm:items-center"
                >
                  <div className="sm:col-span-6">
                    <label htmlFor="home-first-search" className="visually-hidden">
                      Search heritage jobs, fellowships, or countries
                    </label>
                    <div className="relative">
                      <Search
                        size={16}
                        className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-[#64748b]"
                        aria-hidden="true"
                      />
                      <input
                        id="home-first-search"
                        name="q"
                        type="search"
                        placeholder="Search museum jobs, conservation, India, Europe..."
                        enterKeyHint="search"
                        className="field-control field-control--search !rounded-[10px] !border-black/10 !bg-white/85"
                      />
                    </div>
                  </div>

                  <div className="sm:col-span-4">
                    <label htmlFor="home-first-category" className="visually-hidden">
                      Select heritage sector
                    </label>
                    <select
                      id="home-first-category"
                      name="category"
                      className="field-control !rounded-[10px] !border-black/10 !bg-white/85"
                    >
                      <option value="all">All 8 Heritage Sectors</option>
                      {HERITAGE_CAREER_CATEGORIES.map((cat) => (
                        <option key={cat.slug} value={cat.slug}>
                          {cat.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <button
                      type="submit"
                      className="heritage-accent-pill inline-flex min-h-[42px] w-full items-center justify-center rounded-[10px] px-4 py-2 text-xs font-semibold transition hover:opacity-90"
                    >
                      Search
                    </button>
                  </div>
                </form>
                <div className="mt-2.5 flex flex-wrap items-center gap-2 text-[11px] font-medium text-[#475569]">
                  <span>Quick search:</span>
                  <Link
                    href={`${ROUTES.jobs}?country=India`}
                    className="rounded-full border border-black/10 bg-white/70 px-2.5 py-0.5 text-black no-underline hover:bg-white"
                  >
                    India
                  </Link>
                  <Link
                    href={`${ROUTES.jobs}?category=conservation`}
                    className="rounded-full border border-black/10 bg-white/70 px-2.5 py-0.5 text-black no-underline hover:bg-white"
                  >
                    Conservation
                  </Link>
                  <Link
                    href={`${ROUTES.jobs}?type=fellowship`}
                    className="rounded-full border border-black/10 bg-white/70 px-2.5 py-0.5 text-black no-underline hover:bg-white"
                  >
                    Fellowships
                  </Link>
                  <Link
                    href={`${ROUTES.jobs}?type=fsj`}
                    className="rounded-full border border-black/10 bg-white/70 px-2.5 py-0.5 text-black no-underline hover:bg-white"
                  >
                    FSJ / BFD Europe
                  </Link>
                </div>
              </search>
            ) : null}
          </div>

          {/* Compact Profile Card (ATJ logo removed from card header as requested) */}
          <div className="flex lg:col-span-4 lg:justify-end">
            <div className="colourful-card w-full max-w-[340px] overflow-hidden rounded-[16px]">
              <div className="p-4">
                <div className="flex items-center justify-end border-b border-black/[0.08] pb-2.5 text-[11px] font-semibold text-[#475569]">
                  <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-bold text-emerald-900">
                    ICOM Member
                  </span>
                </div>

                <div className="mt-3 flex items-center gap-3.5">
                  <img
                    src={VERIFIED_PORTFOLIO.portraitImage}
                    alt={VERIFIED_PORTFOLIO.fullName}
                    width={64}
                    height={64}
                    fetchPriority="high"
                    className="h-16 w-16 shrink-0 rounded-[10px] border border-emerald-600/25 object-cover shadow-xs"
                  />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold tracking-[-0.02em] text-black">
                      {VERIFIED_PORTFOLIO.fullName}
                    </p>
                    <p className="mt-0.5 text-xs font-semibold text-[var(--accent-forest)]">
                      Museologist &amp; Heritage Professional
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#475569]">
                      {VERIFIED_PORTFOLIO.location}
                    </p>
                  </div>
                </div>

                <div className="mt-3 flex items-center gap-4 border-t border-black/[0.08] pt-2.5 text-xs font-semibold">
                  <Link href={ROUTES.portfolio} className="text-black no-underline hover:underline">
                    Portfolio →
                  </Link>
                  <Link
                    href={ROUTES.jobs}
                    className="text-[var(--accent-forest)] no-underline hover:underline"
                  >
                    Jobs →
                  </Link>
                  <Link
                    href={`${ROUTES.portfolio}#contact`}
                    className="text-[#475569] no-underline hover:text-black"
                  >
                    Contact →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Visual Editorial Heritage Plates */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {HERITAGE_VISUAL_PLATES.map((plate, index) => (
            <Link
              key={plate.title}
              href={plate.href}
              className="colourful-card group block overflow-hidden rounded-[16px] text-black no-underline transition duration-200 hover:-translate-y-0.5"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-900">
                <img
                  src={plate.image}
                  alt={plate.alt}
                  width={640}
                  height={400}
                  fetchPriority={index === 0 ? "high" : undefined}
                  loading={index === 0 ? undefined : "lazy"}
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent"
                />
                <span className="absolute bottom-2.5 left-3 rounded-full bg-white/90 px-2.5 py-0.5 text-[10px] font-bold tracking-tight text-slate-900 shadow-xs">
                  {plate.tag}
                </span>
              </div>
              <div className="flex items-center justify-between px-4 py-3">
                <span className="text-sm font-bold tracking-[-0.02em] text-black">
                  {plate.title}
                </span>
                <span className="text-xs font-semibold text-[var(--accent-forest)] transition group-hover:translate-x-0.5">
                  Explore →
                </span>
              </div>
              <div aria-hidden="true" className={`h-1 w-full bg-gradient-to-r ${plate.accentBar}`} />
            </Link>
          ))}
        </div>
        <p className="scene-hero-sub mt-2.5 text-[11px] font-medium">
          Illustrative heritage domain scenes · Verified personal photograph shown in Profile Card &amp; Portfolio.
        </p>

        {PUBLIC_FEATURE_FLAGS.showHomepageJobsAndSearch ? (
          <div className="colourful-card mt-6 grid gap-4 rounded-[16px] p-4 sm:p-5 lg:grid-cols-12 lg:items-center">
            <div className="flex items-start gap-2.5 lg:col-span-5">
              <ShieldCheck size={18} className="mt-0.5 shrink-0 text-[var(--accent-forest)]" aria-hidden="true" />
              <p className="text-xs leading-relaxed text-[#334155]">
                <strong className="text-black">Verification Notice:</strong> Roles and fellowships on{" "}
                <strong>akhiltj.in</strong> are curated directly from museums, universities, and
                moderated employer submissions — never fabricated.{" "}
                <Link href={ROUTES.disclosures} className="font-semibold text-[var(--accent-forest)] underline">
                  Transparency policy →
                </Link>
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:col-span-7">
              <Link
                href={ROUTES.jobs}
                className="inline-flex items-center gap-1.5 rounded-[10px] border border-black/10 bg-white/80 px-3 py-2 text-xs font-semibold text-black no-underline transition hover:border-black/30"
              >
                <Search size={13} className="shrink-0 text-[var(--accent-forest)]" aria-hidden="true" />
                <span>Job Board</span>
              </Link>
              <Link
                href={ROUTES.cvBuilder}
                className="inline-flex items-center gap-1.5 rounded-[10px] border border-black/10 bg-white/80 px-3 py-2 text-xs font-semibold text-black no-underline transition hover:border-black/30"
              >
                <FileText size={13} className="shrink-0 text-[var(--accent-forest)]" aria-hidden="true" />
                <span>CV Builder</span>
              </Link>
              <Link
                href={ROUTES.letterBuilder}
                className="inline-flex items-center gap-1.5 rounded-[10px] border border-black/10 bg-white/80 px-3 py-2 text-xs font-semibold text-black no-underline transition hover:border-black/30"
              >
                <PenLine size={13} className="shrink-0 text-[var(--accent-forest)]" aria-hidden="true" />
                <span>Letter Builder</span>
              </Link>
              <Link
                href={ROUTES.careersAccount}
                className="inline-flex items-center gap-1.5 rounded-[10px] border border-black/10 bg-white/80 px-3 py-2 text-xs font-semibold text-black no-underline transition hover:border-black/30"
              >
                <Bell size={13} className="shrink-0 text-[var(--accent-forest)]" aria-hidden="true" />
                <span>Job Alerts</span>
              </Link>
            </div>
          </div>
        ) : null}
      </section>

      {/* 2. What This Website Is — Flowing Frosted Text Sections Interspersed with Ad Photos & Trending Video Panels */}
      <section className="mx-auto max-w-[1440px] space-y-8 px-5 py-6">
        {/* Text Block A: Portfolio Overview */}
        <div className="colourful-card grid gap-6 rounded-[18px] p-6 sm:p-8 md:grid-cols-12 md:items-center">
          <div className="md:col-span-4">
            <span className="inline-block rounded-full bg-emerald-100 px-3 py-1 text-[11px] font-bold text-emerald-900">
              Verified Monograph
            </span>
            <h2 className="gallery-h2 mt-2.5 text-black">What this website offers</h2>
          </div>
          <div className="space-y-3 text-sm leading-relaxed text-[#334155] md:col-span-5">
            <p>
              <strong className="text-black">Personal Museology Portfolio:</strong> Explore my
              completed MA in Museology (6th position), ICOM conference attendance in Dubai (2025),
              museum planning Detailed Project Report for Vazhachal Forest Museum, conservation work
              with Acharya Shanti Sagar Foundation (ASSF) and Deccan College, and research at PAMA
              Institute.{" "}
              <Link
                href={ROUTES.portfolio}
                className="font-semibold text-[var(--accent-forest)] underline"
              >
                Open portfolio dossier →
              </Link>
            </p>
          </div>
          <div className="overflow-hidden rounded-[12px] border border-black/[0.08] md:col-span-3">
            <img
              src="/images/hero-vazhachal-rainforest.jpg"
              alt="Kerala rainforest natural history interpretation landscape"
              width={480}
              height={300}
              loading="lazy"
              className="aspect-[16/10] w-full object-cover"
            />
          </div>
        </div>

        {/* Ad Panel 1: Wide Photo / Banner Space Inline Within Text */}
        <AdSlotBanner
          placement="careers_top_banner"
          showPreviewPlaceholder
          mediaKind="photo"
          placeholderTitle="Wide display photo or AdSense banner space"
          placeholderHint="Dedicated photo & display advertisement panel right inside homepage reading text."
        />

        {/* Text Block B: Heritage Careers (behind feature flag) */}
        {PUBLIC_FEATURE_FLAGS.showHomepageJobsAndSearch ? (
          <div className="colourful-card grid gap-6 rounded-[18px] p-6 sm:p-8 md:grid-cols-12 md:items-center">
            <div className="md:col-span-4">
              <span className="inline-block rounded-full bg-amber-100 px-3 py-1 text-[11px] font-bold text-amber-900">
                Global Opportunity Index
              </span>
              <h3 className="mt-2.5 text-xl font-bold tracking-[-0.02em] text-black">
                International Heritage Careers
              </h3>
            </div>
            <div className="space-y-3 text-sm leading-relaxed text-[#334155] md:col-span-5">
              <p>
                <strong className="text-black">Verified Opportunity Index:</strong> Search museums,
                archaeology, conservation, archives, libraries, and heritage research roles globally —
                including fellowships, internships, scholarships, volunteering, FSJ Kultur, and BFD
                placements, alongside employer submissions and candidate job alerts.{" "}
                <Link
                  href={ROUTES.jobs}
                  className="font-semibold text-[var(--accent-forest)] underline"
                >
                  Browse job notifications →
                </Link>
              </p>
            </div>
            <div className="overflow-hidden rounded-[12px] border border-black/[0.08] md:col-span-3">
              <img
                src="/images/heritage-museum-gallery.jpg"
                alt="Museum gallery interior showcasing illuminated exhibition cases"
                width={480}
                height={300}
                loading="lazy"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
          </div>
        ) : null}

        {/* Ad Panel 2 & 3: Dual Partner Photo Ad + Trending News / Video Player Within Text */}
        <div className="grid gap-3 lg:grid-cols-2">
          <AdSlotBanner
            placement="home_inline"
            showPreviewPlaceholder
            mediaKind="photo"
            placeholderTitle="Partner photo advertisement panel"
            placeholderHint="Showcase sponsored institution calls, exhibitions, training courses, or image ads."
          />
          <AdSlotBanner
            placement="trending_video"
            showPreviewPlaceholder
            mediaKind="video"
            placeholderTitle="Trending news & heritage video player"
            placeholderHint="Watch trending cultural sector news, video stories, or sponsored video clips inline."
          />
        </div>

        {/* Text Block C: CV & Application Letter Tools */}
        <div className="colourful-card grid gap-6 rounded-[18px] p-6 sm:p-8 md:grid-cols-12 md:items-center">
          <div className="md:col-span-4">
            <span className="inline-block rounded-full bg-indigo-100 px-3 py-1 text-[11px] font-bold text-indigo-900">
              Free Career Toolkits
            </span>
            <h3 className="mt-2.5 text-xl font-bold tracking-[-0.02em] text-black">
              Free CV &amp; Letter Builders
            </h3>
          </div>
          <div className="space-y-3 text-sm leading-relaxed text-[#334155] md:col-span-5">
            <p>
              <strong className="text-black">Ready-to-Export Templates:</strong> Draft Academic,
              Museum Professional, Conservation, and European-style CVs alongside Cover Letters,
              FSJ/BFD Motivation Letters, Statements of Purpose, and Direct Application Emails with
              instant copy and PDF export.{" "}
              <Link
                href={ROUTES.cvBuilder}
                className="font-semibold text-[var(--accent-forest)] underline"
              >
                CV Builder →
              </Link>{" "}
              ·{" "}
              <Link
                href={ROUTES.letterBuilder}
                className="font-semibold text-[var(--accent-forest)] underline"
              >
                Letter Builder →
              </Link>
            </p>
          </div>
          <div className="overflow-hidden rounded-[12px] border border-black/[0.08] md:col-span-3">
            <img
              src="/images/conservation-manuscripts-studio.jpg"
              alt="Conservation craft studio desk with palm-leaf folios and pigment dishes"
              width={480}
              height={300}
              loading="lazy"
              className="aspect-[16/10] w-full object-cover"
            />
          </div>
        </div>

        {/* Ad Panel 4: Inline Video / Feed Sponsor Panel */}
        <AdSlotBanner
          placement="jobs_in_feed"
          showPreviewPlaceholder
          mediaKind="video"
          placeholderTitle="Inline sponsored video & exhibition spotlight"
          placeholderHint="Additional inline video/photo slot for partner campaigns and ongoing site earnings."
        />
      </section>

      {/* Focus Areas Strip (behind feature flag, off by default to avoid repetition) */}
      {PUBLIC_FEATURE_FLAGS.showHomepageJobsAndSearch ? (
        <section className="mx-auto max-w-[1440px] px-5 pt-4 pb-8">
          <div className="colourful-card flex flex-col gap-3 rounded-[16px] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="text-xs font-bold tracking-wide text-[#475569] uppercase">Focus areas</h2>
            <ul className="flex flex-wrap gap-2 text-xs font-semibold">
              {SMALL_FOCUS_AREAS.map((area) => (
                <li key={area.label}>
                  <Link
                    href={area.href}
                    className={`inline-flex items-center rounded-full border px-3 py-1 no-underline transition ${area.chipClass}`}
                  >
                    {area.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}
    </main>
  );
}
