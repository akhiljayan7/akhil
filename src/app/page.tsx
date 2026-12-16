import Link from "next/link";
import { AtmosphereQuickStrip } from "@/components/layout/AtmosphericEffects";
import { BrandMark } from "@/components/layout/BrandLogo";
import { AdSlotBanner } from "@/components/monetisation/AdSlotBanner";
import { VERIFIED_PORTFOLIO } from "@/data/verified-profile";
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
    label: "Heritage careers",
    href: ROUTES.jobs,
    chipClass: "border-sky-500/30 bg-sky-50 text-sky-950 hover:bg-sky-100",
  },
  {
    label: "CV & Letter tools",
    href: ROUTES.cvBuilder,
    chipClass: "border-violet-500/30 bg-violet-50 text-violet-950 hover:bg-violet-100",
  },
];

const HERITAGE_VISUAL_PLATES = [
  {
    title: "Vazhachal Forest Museum",
    tag: "Ecological Interpretation",
    href: `${ROUTES.portfolio}#vazhachal`,
    image: "/images/hero-vazhachal-rainforest.jpg",
    alt: "Misty monsoon Kerala rainforest walkway leading toward waterfalls",
    accentBar: "from-emerald-600 to-teal-500",
  },
  {
    title: "Manuscript & Object Care",
    tag: "Conservation Practice",
    href: `${ROUTES.portfolio}#assf-manuscripts`,
    image: "/images/conservation-manuscripts-studio.jpg",
    alt: "Palm-leaf manuscripts with conservation pigments, brushes, and brass magnifier",
    accentBar: "from-amber-600 to-orange-500",
  },
  {
    title: "Museum Gallery Curation",
    tag: "Exhibitions & ICOM",
    href: `${ROUTES.portfolio}#exhibitions`,
    image: "/images/heritage-museum-gallery.jpg",
    alt: "Terracotta and sapphire museum gallery with illuminated artefact display cases",
    accentBar: "from-rose-600 to-pink-500",
  },
  {
    title: "International Heritage Jobs",
    tag: "Verified Sector Calls",
    href: ROUTES.jobs,
    image: "/images/kerala-monsoon-courtyard.jpg",
    alt: "Kerala heritage courtyard illuminated with brass lamps under monsoon twilight",
    accentBar: "from-indigo-600 to-cyan-500",
  },
];

export default async function HomePage() {
  const homeCopy = await getSitePageContent("home");
  const heroHeadline =
    homeCopy.title && !homeCopy.title.includes("—")
      ? homeCopy.title
      : "I am Akhil TJ, a museologist and heritage professional.";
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
          </div>

          {/* Compact Name-Tag Style Profile Card */}
          <div className="flex lg:col-span-4 lg:justify-end">
            <div className="colourful-card w-full max-w-[340px] overflow-hidden rounded-[16px]">
              <div
                aria-hidden="true"
                className="h-1.5 w-full bg-gradient-to-r from-emerald-500 via-amber-500 to-sky-500"
              />
              <div className="p-4">
                <div className="flex items-center justify-between border-b border-black/[0.08] pb-2 text-[11px] font-semibold text-[#475569]">
                  <span className="inline-flex items-center gap-1.5">
                    <BrandMark size={20} />
                    <span>akhiltj.in · Name tag</span>
                  </span>
                  <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-900">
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
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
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
          Illustrative heritage domain scenes · Verified personal photograph shown in Name Tag &amp; Portfolio.
        </p>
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
            <p className="mt-1 text-xs font-medium text-[#475569]">One single domain at akhiltj.in</p>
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

        {/* Text Block B: Heritage Careers */}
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

      {/* 3. Small, Compact Colourful Focus Areas Strip */}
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
    </main>
  );
}
