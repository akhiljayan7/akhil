import Link from "next/link";
import { Bell, FileText, Mail, PenLine, Search, ShieldCheck } from "lucide-react";
import { HeritageQuizCard } from "@/components/heritage/HeritageQuizCard";
import { AtmosphereQuickStrip } from "@/components/layout/AtmosphericEffects";
import { AdSlotBanner } from "@/components/monetisation/AdSlotBanner";
import { HERITAGE_CAREER_CATEGORIES } from "@/data/career-categories";
import { VERIFIED_PORTFOLIO } from "@/data/verified-profile";
import { PUBLIC_FEATURE_FLAGS } from "@/lib/feature-flags";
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
    linkLabel: "Vazhachal Forest Museum",
    caption: "Forest walkway and waterfall view representing the Vazhachal Forest Museum project",
    href: `${ROUTES.portfolio}#vazhachal`,
    image: "/images/hero-vazhachal-rainforest.jpg",
    alt: "Wooden canopy walkway beside a misty forest waterfall",
    accentBar: "from-emerald-600 to-teal-500",
  },
  {
    linkLabel: "Manuscript conservation",
    caption: "Palm-leaf manuscripts with conservation pigments, brushes and a magnifying glass",
    href: `${ROUTES.portfolio}#assf-manuscripts`,
    image: "/images/conservation-manuscripts-studio.jpg",
    alt: "Palm-leaf manuscripts arranged with natural pigments, brushes, and a brass magnifying glass",
    accentBar: "from-amber-600 to-orange-500",
  },
  {
    linkLabel: "Museum exhibitions",
    caption: "Exhibition gallery with arched corridors and illuminated display cases",
    href: `${ROUTES.portfolio}#exhibitions`,
    image: "/images/heritage-museum-gallery.jpg",
    alt: "Museum exhibition hall with arched walls and illuminated glass display cases",
    accentBar: "from-rose-600 to-pink-500",
  },
];

const JOBS_VISUAL_PLATE = {
  linkLabel: "Heritage job listings",
  caption: "Courtyard architecture at twilight representing heritage sector opportunities",
  href: ROUTES.jobs,
  image: "/images/kerala-monsoon-courtyard.jpg",
  alt: "Traditional courtyard building lit by lamps under twilight rain",
  accentBar: "from-indigo-600 to-cyan-500",
};

const HERITAGE_VISUAL_PLATES = PUBLIC_FEATURE_FLAGS.showHomepageJobsAndSearch
  ? [...BASE_VISUAL_PLATES, JOBS_VISUAL_PLATE]
  : BASE_VISUAL_PLATES;

export default function HomePage() {
  return (
    <main className="relative">
      {/* 1. Hero Section: Title, Controls & Profile Card */}
      <section className="mx-auto max-w-[1440px] px-5 pt-8 pb-10 sm:pt-12 sm:pb-14">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          <div className="text-left lg:col-span-8">
            <h1 className="studio-statement scene-hero-text max-w-[30ch]">Akhil T J</h1>
            <p className="mt-3 max-w-[65ch] text-xl font-semibold tracking-[-0.02em] text-black sm:text-2xl">
              Museologist and heritage professional
            </p>
            <p className="scene-hero-sub mt-2 max-w-[70ch] text-base leading-relaxed sm:text-lg">
              Portfolio, heritage job listings, and free CV and cover-letter tools.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <AtmosphereQuickStrip />
            </div>

            {PUBLIC_FEATURE_FLAGS.showHomepageJobsAndSearch ? (
              <search className="mt-6 max-w-3xl">
                <form
                  action={ROUTES.jobs}
                  method="GET"
                  className="colourful-card grid gap-2.5 rounded-[16px] p-2.5 sm:grid-cols-12 sm:items-center"
                >
                  <div className="sm:col-span-6">
                    <label htmlFor="home-first-search" className="visually-hidden">
                      Search heritage jobs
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
                        placeholder="Search jobs"
                        className="field-control field-control--search !rounded-[10px] !border-black/10 !bg-white/85"
                      />
                    </div>
                  </div>
                  <div className="sm:col-span-4">
                    <label htmlFor="home-first-category" className="visually-hidden">
                      Category
                    </label>
                    <select
                      id="home-first-category"
                      name="category"
                      className="field-control !rounded-[10px] !border-black/10 !bg-white/85"
                    >
                      <option value="all">All sectors</option>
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
                      className="heritage-accent-pill inline-flex min-h-[42px] w-full items-center justify-center rounded-[10px] px-4 py-2 text-xs font-semibold"
                    >
                      Search
                    </button>
                  </div>
                </form>
              </search>
            ) : null}
          </div>

          {/* Profile Card */}
          <div className="flex lg:col-span-4 lg:justify-end">
            <div className="colourful-card w-full max-w-[340px] overflow-hidden rounded-[16px] text-left">
              <div className="p-4">
                <div className="flex items-center justify-between gap-3 border-b border-black/[0.08] pb-2.5 text-[11px] font-semibold text-[#475569]">
                  <span>Museologist profile</span>
                  <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-bold text-emerald-900">
                    ICOM member
                  </span>
                </div>

                <div className="mt-3 flex items-center gap-3.5">
                  <img
                    src={VERIFIED_PORTFOLIO.portraitImage}
                    alt="Portrait of Akhil T J at an international museum conference"
                    width={64}
                    height={64}
                    fetchPriority="high"
                    className="h-16 w-16 shrink-0 rounded-[10px] border border-emerald-600/25 object-cover shadow-xs"
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-bold tracking-[-0.02em] text-black">Akhil T J</p>
                    <p className="mt-0.5 text-xs font-semibold text-[var(--accent-forest)]">
                      Museologist and heritage professional
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#475569]">
                      {VERIFIED_PORTFOLIO.location}
                    </p>
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-4 border-t border-black/[0.08] pt-2.5 text-xs font-semibold">
                  <Link href={ROUTES.portfolio} className="text-black no-underline hover:underline">
                    See the portfolio
                  </Link>
                  <Link
                    href="/#contact"
                    className="text-[var(--accent-forest)] no-underline hover:underline"
                  >
                    Contact
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Visual Editorial Plates */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {HERITAGE_VISUAL_PLATES.map((plate, index) => (
            <article
              key={plate.linkLabel}
              className="colourful-card flex flex-col overflow-hidden rounded-[16px] text-left text-black"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-900">
                <img
                  src={plate.image}
                  alt={plate.alt}
                  width={640}
                  height={400}
                  fetchPriority={index === 0 ? "high" : undefined}
                  loading={index === 0 ? undefined : "lazy"}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between gap-3 p-4">
                <p className="text-xs leading-relaxed text-[#475569]">{plate.caption}</p>
                <Link
                  href={plate.href}
                  className="text-sm font-bold tracking-[-0.02em] text-black underline underline-offset-4 hover:text-[var(--accent-forest)]"
                >
                  {plate.linkLabel}
                </Link>
              </div>
              <div aria-hidden="true" className={`h-1 w-full bg-gradient-to-r ${plate.accentBar}`} />
            </article>
          ))}
        </div>

        {PUBLIC_FEATURE_FLAGS.showHomepageJobsAndSearch ? (
          <div className="colourful-card mt-6 grid gap-4 rounded-[16px] p-4 sm:p-5 lg:grid-cols-12 lg:items-center">
            <div className="flex items-start gap-2.5 lg:col-span-5">
              <ShieldCheck size={18} className="mt-0.5 shrink-0 text-[var(--accent-forest)]" aria-hidden="true" />
              <p className="text-xs leading-relaxed text-[#334155]">
                Job listings live on{" "}
                <Link href={ROUTES.jobs} className="underline">
                  Heritage jobs
                </Link>
                .
              </p>
            </div>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:col-span-7">
              <Link href={ROUTES.jobs}>Job board</Link>
              <Link href={ROUTES.cvBuilder}>CV tools</Link>
              <Link href={ROUTES.letterBuilder}>Letter tools</Link>
              <Link href={ROUTES.careersAccount}>
                <Bell size={13} aria-hidden="true" /> Job alerts
              </Link>
            </div>
          </div>
        ) : null}
      </section>

      {/* 2. Profile Overview, Tools & Museum Quiz */}
      <section className="mx-auto max-w-[1440px] space-y-8 px-5 py-6 text-left">
        {/* Portfolio Overview */}
        <div className="colourful-card grid gap-6 rounded-[18px] p-6 sm:p-8 md:grid-cols-12 md:items-start">
          <div className="md:col-span-4">
            <p className="text-xs font-semibold text-emerald-800">Profile</p>
            <h2 className="gallery-h2 mt-1.5 text-black">What this website offers</h2>
          </div>

          <div className="max-w-[75ch] space-y-3 text-sm leading-relaxed text-[#334155] md:col-span-5">
            <p>
              Explore my MA Museology, 6th position background, 27th ICOM General Conference
              attendance in Dubai in November 2025, museum planning detailed project report (DPR)
              for the Vazhachal Forest Museum, and field work across cultural institutions:
            </p>
            <ul className="list-disc space-y-1 pl-5">
              <li>Acharya Shanti Sagar Foundation (ASSF) in Bengaluru</li>
              <li>Deccan College Archaeology Museum in Pune</li>
              <li>
                PAMA Institute for the Advancement of Transdisciplinary Archaeological Sciences (PAMA)
                in Ernakulam
              </li>
            </ul>
            <p>
              <Link
                href={ROUTES.portfolio}
                className="font-semibold text-[var(--accent-forest)] underline"
              >
                See the portfolio
              </Link>
            </p>
          </div>

          <figure className="md:col-span-3">
            <div className="overflow-hidden rounded-[12px] border border-black/[0.08]">
              <img
                src="/images/hero-vazhachal-rainforest.jpg"
                alt="Forest walkway leading toward a waterfall in a misty tropical canopy"
                width={480}
                height={300}
                loading="lazy"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
            <figcaption className="mt-2 text-xs leading-relaxed text-[#475569]">
              Forest walkway image representing the Vazhachal Forest Museum planning project; artwork
              credited on Acknowledgements.
            </figcaption>
          </figure>
        </div>

        <AdSlotBanner placement="careers_top_banner" />

        {PUBLIC_FEATURE_FLAGS.showHomepageJobsAndSearch ? (
          <div className="colourful-card rounded-[18px] p-6">
            <h2>International heritage careers</h2>
          </div>
        ) : null}

        <div className="grid gap-3 lg:grid-cols-2">
          <AdSlotBanner placement="home_inline" />
          <AdSlotBanner placement="trending_video" />
        </div>

        {/* CV & Letter Tools */}
        <div className="colourful-card grid gap-6 rounded-[18px] p-6 sm:p-8 md:grid-cols-12 md:items-start">
          <div className="md:col-span-4">
            <p className="text-xs font-semibold text-indigo-800">Career toolkit</p>
            <h2 className="mt-1.5 text-xl font-bold tracking-[-0.02em] text-black">
              CV and letter tools
            </h2>
          </div>

          <div className="max-w-[75ch] space-y-3 text-sm leading-relaxed text-[#334155] md:col-span-5">
            <p>
              Draft academic, museum, conservation, and European-style CVs alongside cover letters,
              voluntary service motivation letters, statements of purpose, and application emails
              with live preview, copy, and PDF export.
            </p>
            <div className="flex flex-wrap gap-5 text-sm font-semibold">
              <Link
                href={ROUTES.cvBuilder}
                className="inline-flex items-center gap-1.5 text-[var(--accent-forest)] underline"
              >
                <FileText size={14} aria-hidden="true" />
                <span>CV and letter tools</span>
              </Link>
              <Link
                href={ROUTES.letterBuilder}
                className="inline-flex items-center gap-1.5 text-black underline"
              >
                <PenLine size={14} aria-hidden="true" />
                <span>Cover and motivation letter tools</span>
              </Link>
            </div>
          </div>

          <figure className="md:col-span-3">
            <div className="overflow-hidden rounded-[12px] border border-black/[0.08]">
              <img
                src="/images/conservation-manuscripts-studio.jpg"
                alt="Palm-leaf manuscripts arranged beside mineral pigment dishes and conservation brushes"
                width={480}
                height={300}
                loading="lazy"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
            <figcaption className="mt-2 text-xs leading-relaxed text-[#475569]">
              Conservation studio table artwork representing manuscript documentation and material
              care; credited on Acknowledgements.
            </figcaption>
          </figure>
        </div>

        <AdSlotBanner placement="jobs_in_feed" />

        {/* Museum and Heritage Quiz */}
        <HeritageQuizCard />

        {/* Contact Section */}
        <section
          id="contact"
          tabIndex={-1}
          aria-labelledby="home-contact-heading"
          className="colourful-card rounded-[18px] p-6 sm:p-8"
        >
          <div className="max-w-[75ch] space-y-4">
            <h2 id="home-contact-heading" className="gallery-h2 text-black">
              Contact
            </h2>
            <p className="text-sm leading-relaxed text-[#334155]">
              For museum planning, conservation projects, research collaborations, or feedback on
              this website, write directly to Akhil T J:
            </p>
            <div className="flex flex-wrap items-center gap-4 text-sm">
              <a
                href={`mailto:${VERIFIED_PORTFOLIO.contact.email}`}
                className="inline-flex items-center gap-2 font-semibold text-black underline"
              >
                <Mail size={15} aria-hidden="true" />
                <span>{VERIFIED_PORTFOLIO.contact.email}</span>
              </a>
              <span className="text-[#475569]">{VERIFIED_PORTFOLIO.location}</span>
            </div>
            <div className="flex flex-wrap gap-5 text-xs font-semibold">
              <a
                href={VERIFIED_PORTFOLIO.contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--accent-forest)] underline"
              >
                LinkedIn profile for Akhil T J
              </a>
              <a
                href={VERIFIED_PORTFOLIO.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-black underline"
              >
                Instagram account {VERIFIED_PORTFOLIO.contact.instagramHandle}
              </a>
              <Link href={ROUTES.portfolio} className="text-black underline">
                See full contact details in portfolio
              </Link>
            </div>
          </div>
        </section>
      </section>

      {/* Focus Areas (behind feature flag, off by default to avoid duplication) */}
      {PUBLIC_FEATURE_FLAGS.showHomepageJobsAndSearch ? (
        <section className="mx-auto max-w-[1440px] px-5 pt-4 pb-8">
          <ul>
            {SMALL_FOCUS_AREAS.map((area) => (
              <li key={area.label}>
                <Link href={area.href}>{area.label}</Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </main>
  );
}
