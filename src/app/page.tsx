import type { Metadata } from "next";
import Link from "next/link";
import {
  Award,
  BookOpen,
  Compass,
  FileText,
  Gamepad2,
  Landmark,
  Mail,
  PenLine,
  ScrollText,
  Sparkles,
  UserCheck,
} from "lucide-react";
import { HeritageQuizCard } from "@/components/heritage/HeritageQuizCard";
import { AtmosphereQuickStrip } from "@/components/layout/AtmosphericEffects";
import { AdSlotBanner } from "@/components/monetisation/AdSlotBanner";
import { VERIFIED_PORTFOLIO } from "@/data/verified-profile";
import { ROUTES, SITE_URL } from "@/lib/routes";

export const metadata: Metadata = {
  title: { absolute: "Akhil T J — Museologist, Portfolio & Heritage Jobs" },
  description:
    "Official website of Akhil Thattaruparambil Jayan (Akhil T J), museologist and heritage professional. Explore portfolio works, museum & conservation jobs, and free CV and letter builders.",
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    title: "Akhil T J — Museologist, Portfolio & Heritage Jobs",
    description:
      "Portfolio of Akhil Thattaruparambil Jayan (Akhil T J), international heritage job board, and free museum & academic CV builders.",
    images: [
      {
        url: "/images/heritage-museum-gallery.jpg",
        width: 1200,
        height: 630,
        alt: "Museology portfolio and heritage career platform by Akhil T J",
      },
    ],
  },
};

export const dynamic = "force-dynamic";

const BENTO_TOP_CARDS = [
  {
    eyebrow: "MUSEUM PLANNING",
    title: "Vazhachal Forest Museum",
    summary: "Detailed project report (DPR) converting an interpretation space into a natural history museum.",
    href: `${ROUTES.portfolio}#vazhachal`,
    cta: "See project",
    image: "/images/hero-vazhachal-rainforest.jpg",
    alt: "Wooden canopy walkway beside a misty forest waterfall",
    badgeClass: "bg-emerald-100 text-emerald-950",
    accentBar: "from-emerald-600 to-teal-500",
  },
  {
    eyebrow: "CONSERVATION",
    title: "Manuscript care",
    summary: "Documentation and treatment practice across paintings, paper and palm-leaf manuscripts.",
    href: `${ROUTES.portfolio}#assf-manuscripts`,
    cta: "See conservation",
    image: "/images/conservation-manuscripts-studio.jpg",
    alt: "Palm-leaf manuscripts arranged with natural pigments, brushes, and a brass magnifying glass",
    badgeClass: "bg-amber-100 text-amber-950",
    accentBar: "from-amber-600 to-orange-500",
  },
  {
    eyebrow: "CURATION",
    title: "Museum exhibitions",
    summary: "Academic exhibitions, design suites, workshops and public heritage outreach in Kerala.",
    href: `${ROUTES.portfolio}#exhibitions`,
    cta: "See exhibitions",
    image: "/images/heritage-museum-gallery.jpg",
    alt: "Museum exhibition hall with arched walls and illuminated glass display cases",
    badgeClass: "bg-rose-100 text-rose-950",
    accentBar: "from-rose-600 to-pink-500",
  },
];

export default function HomePage() {
  return (
    <main className="relative">
      {/* 1. Asymmetric Editorial Hero + Big Portrait & Name Tag */}
      <section aria-labelledby="hero-main-heading" className="relative overflow-hidden">
        <div className="mx-auto max-w-[1200px] px-4 pt-5 pb-8 sm:px-8 sm:pt-14 sm:pb-16">
          {/* Eyebrow Pill with vertical divider */}
          <div className="inline-flex max-w-full flex-wrap items-center gap-2 rounded-full border border-black/10 bg-white/90 px-3.5 py-1 text-[11px] shadow-xs sm:gap-3 sm:px-4 sm:py-1.5 sm:text-xs">
            <span className="font-bold tracking-wide text-[var(--accent-forest)]">AKHIL T J</span>
            <span aria-hidden="true" className="h-3.5 w-px bg-black/20" />
            <span className="font-medium text-slate-700">Museologist and heritage professional</span>
          </div>

          <div className="mt-4 grid gap-5 sm:mt-6 lg:grid-cols-12 lg:items-center lg:gap-8">
            <div className="min-w-0 text-left lg:col-span-6">
              <h1
                id="hero-main-heading"
                className="studio-statement scene-hero-text max-w-[14ch] text-[2.25rem] leading-[1.02] font-bold tracking-[-0.03em] sm:text-[3.75rem] lg:text-[4.25rem]"
              >
                Akhil T J
              </h1>

              <p className="scene-hero-sub mt-3 max-w-[44ch] text-[15px] leading-relaxed sm:mt-4 sm:text-lg">
                <strong className="scene-hero-strong font-semibold">
                  Museologist and heritage professional.
                </strong>{" "}
                Portfolio, heritage job listings, and free CV and cover-letter tools.
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-2.5 sm:mt-5 sm:gap-3">
                <Link
                  href={ROUTES.portfolio}
                  className="heritage-accent-pill inline-flex min-h-[44px] items-center justify-center rounded-full px-5 text-xs font-semibold whitespace-nowrap no-underline transition hover:opacity-90 sm:h-11 sm:px-6 sm:text-sm"
                >
                  See portfolio
                </Link>
                <Link
                  href={ROUTES.cvBuilder}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-black/15 bg-white px-5 text-xs font-semibold whitespace-nowrap text-black no-underline transition hover:border-black sm:h-11 sm:px-6 sm:text-sm"
                >
                  CV and letter tools
                </Link>
              </div>

              {/* Compact Symbol-Only Weather & Colour Bar */}
              <div className="mt-4 sm:mt-6">
                <AtmosphereQuickStrip />
              </div>
            </div>

            {/* Right Prominent Big Portrait & Name Tag Card */}
            <div className="min-w-0 lg:col-span-6">
              <article className="grok-bento-card overflow-hidden bg-white p-4 text-left shadow-sm sm:p-6">
                <div className="flex flex-row items-start gap-3.5 sm:items-center sm:gap-5">
                  <img
                    src={VERIFIED_PORTFOLIO.portraitImage}
                    alt="Portrait of Akhil Thattaruparambil Jayan at the 27th ICOM General Conference"
                    width={160}
                    height={160}
                    fetchPriority="high"
                    className="h-24 w-24 shrink-0 rounded-[16px] border-2 border-black/10 object-cover shadow-sm sm:h-36 sm:w-36 sm:rounded-[20px]"
                  />
                  <div className="min-w-0 flex-1 space-y-1.5 sm:space-y-2">
                    <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                      <span className="rounded-full bg-emerald-600 px-2.5 py-0.5 text-[10px] font-bold text-white sm:px-3 sm:text-[11px]">
                        ICOM member
                      </span>
                      <span className="text-[11px] font-medium text-slate-600 sm:text-xs">
                        {VERIFIED_PORTFOLIO.location}
                      </span>
                    </div>
                    <p className="text-lg leading-tight font-bold tracking-[-0.02em] text-black sm:text-2xl">
                      {VERIFIED_PORTFOLIO.fullName}
                    </p>
                    <p className="text-xs font-medium text-[var(--accent-forest)] sm:text-sm">
                      Museologist and heritage professional
                    </p>
                    <p className="text-xs leading-relaxed text-slate-600">
                      MA Museology graduate. Attended the 27th ICOM General Conference in Dubai alongside work across museums, manuscripts, and heritage documentation.
                    </p>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1200px] space-y-10 px-4 pb-12 sm:space-y-14 sm:px-8 sm:pb-14">
        {/* 2. Grok-Style Asymmetric Bento Showcase Grid */}
        <section aria-label="Core heritage showcase" className="space-y-4 sm:space-y-5">
          <div className="grok-rule pt-4">
            <p className="text-xs font-bold text-[var(--accent-bronze)]">Practice and focus</p>
          </div>

          {/* Row 1: 3 Equal Bento Cards */}
          <div className="grid gap-4 sm:gap-5 md:grid-cols-3">
            {BENTO_TOP_CARDS.map((card, index) => (
              <article
                key={card.title}
                className="grok-bento-card flex flex-col justify-between overflow-hidden text-left transition hover:shadow-md"
              >
                <div className="p-4 pb-3 sm:p-6 sm:pb-4">
                  <span
                    className={`inline-flex rounded-full px-3 py-0.5 text-[11px] font-bold tracking-wide ${card.badgeClass}`}
                  >
                    {card.eyebrow}
                  </span>
                  <h2 className="mt-2.5 text-lg font-bold tracking-[-0.02em] text-black sm:mt-3 sm:text-xl">
                    {card.title}
                  </h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:mt-2">{card.summary}</p>
                </div>

                <div className="px-4 pb-4 sm:px-6">
                  <div className="overflow-hidden rounded-[14px] border border-black/[0.08] bg-slate-900 sm:rounded-[18px]">
                    <img
                      src={card.image}
                      alt={card.alt}
                      width={560}
                      height={340}
                      loading={index === 0 ? undefined : "lazy"}
                      className="aspect-[16/10] w-full object-cover"
                    />
                  </div>
                  <div className="mt-3 sm:mt-4">
                    <Link
                      href={card.href}
                      className="inline-flex min-h-[40px] items-center rounded-full border border-black/15 bg-white px-4 text-xs font-bold text-black no-underline transition hover:border-black sm:h-9 sm:min-h-0"
                    >
                      {card.cta}
                    </Link>
                  </div>
                </div>
                <div aria-hidden="true" className={`h-1.5 w-full bg-gradient-to-r ${card.accentBar}`} />
              </article>
            ))}
          </div>

          {/* Row 2: 1-Col Profile Card + 2-Col Dashed Bento Career Toolkit Card (Grok "Your product" Pattern) */}
          <div className="grid gap-5 md:grid-cols-3">
            {/* Column 1: Profile & ICOM Card */}
            <article className="grok-bento-card flex flex-col justify-between bg-gradient-to-br from-amber-50 via-white to-emerald-50 p-6 text-left">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-amber-950">Museologist profile</span>
                  <span className="rounded-full bg-emerald-600 px-2.5 py-0.5 text-[10px] font-bold text-white">
                    ICOM member
                  </span>
                </div>

                <div className="mt-4 flex items-center gap-3.5">
                  <img
                    src={VERIFIED_PORTFOLIO.portraitImage}
                    alt="Portrait of Akhil T J at an international museum conference"
                    width={68}
                    height={68}
                    fetchPriority="high"
                    className="h-16 w-16 shrink-0 rounded-[16px] border-2 border-white object-cover shadow-sm"
                  />
                  <div className="min-w-0">
                    <p className="text-base font-bold text-black">Akhil T J</p>
                    <p className="text-xs text-slate-600">{VERIFIED_PORTFOLIO.location}</p>
                  </div>
                </div>

                <p className="mt-4 text-xs leading-relaxed text-slate-700">
                  Attended the 27th ICOM General Conference in Dubai (November 2025) alongside fieldwork
                  with ASSF, Deccan College, and PAMA Institute.
                </p>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                <Link
                  href={ROUTES.portfolio}
                  className="heritage-accent-pill inline-flex h-9 items-center rounded-full px-4 text-xs font-bold no-underline"
                >
                  See the portfolio
                </Link>
                <a
                  href="#contact"
                  className="inline-flex h-9 items-center rounded-full border border-black/15 bg-white px-4 text-xs font-bold text-black no-underline hover:border-black"
                >
                  Contact
                </a>
              </div>
            </article>

            {/* Column 2-3 (Dashed Bento Card): Academic Credentials & CV Toolkit */}
            <article className="grok-dashed-card flex flex-col justify-between p-6 text-left md:col-span-2 sm:p-8">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-100 px-3 py-1 text-xs font-bold text-indigo-950">
                    <Landmark size={13} aria-hidden="true" />
                    <span>Qualifications and tools</span>
                  </span>
                  <span className="text-xs font-semibold text-slate-500">Free templates</span>
                </div>

                <h2 className="mt-3 text-2xl font-bold tracking-[-0.02em] text-black">
                  Academic profile and CV builder toolkit
                </h2>
                <p className="mt-2 max-w-[65ch] text-sm leading-relaxed text-slate-600">
                  MA Museology (Grade A-) background paired with free academic, museum, conservation,
                  and European-style CV and cover-letter builders with instant PDF export.
                </p>

                <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  <div className="rounded-[16px] border border-black/[0.08] bg-white p-3.5">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-[8px] bg-emerald-500 text-white">
                      <Award size={14} aria-hidden="true" />
                    </span>
                    <p className="mt-2 text-xs font-bold text-black">MA Museology (Grade A-)</p>
                  </div>
                  <div className="rounded-[16px] border border-black/[0.08] bg-white p-3.5">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-[8px] bg-teal-600 text-white">
                      <Compass size={14} aria-hidden="true" />
                    </span>
                    <p className="mt-2 text-xs font-bold text-black">Vazhachal DPR</p>
                  </div>
                  <div className="rounded-[16px] border border-black/[0.08] bg-white p-3.5">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-[8px] bg-amber-500 text-white">
                      <ScrollText size={14} aria-hidden="true" />
                    </span>
                    <p className="mt-2 text-xs font-bold text-black">ASSF Conservation</p>
                  </div>
                  <div className="rounded-[16px] border border-black/[0.08] bg-white p-3.5">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-[8px] bg-indigo-600 text-white">
                      <UserCheck size={14} aria-hidden="true" />
                    </span>
                    <p className="mt-2 text-xs font-bold text-black">Deccan &amp; PAMA</p>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href={ROUTES.cvBuilder}
                  className="heritage-accent-pill inline-flex h-10 items-center gap-1.5 rounded-full px-5 text-xs font-bold no-underline"
                >
                  <FileText size={14} aria-hidden="true" />
                  <span>CV and letter tools</span>
                </Link>
                <Link
                  href={ROUTES.letterBuilder}
                  className="inline-flex h-10 items-center gap-1.5 rounded-full border border-black/15 bg-white px-5 text-xs font-bold text-black no-underline hover:border-black"
                >
                  <PenLine size={14} aria-hidden="true" />
                  <span>Cover and motivation letters</span>
                </Link>
                <Link
                  href={ROUTES.resources}
                  className="inline-flex h-10 items-center gap-1.5 rounded-full border border-black/15 bg-white px-5 text-xs font-bold text-black no-underline hover:border-black"
                >
                  <BookOpen size={14} aria-hidden="true" />
                  <span>Career resources</span>
                </Link>
              </div>
            </article>
          </div>
        </section>

        <div className="grid gap-6 lg:grid-cols-2">
          <AdSlotBanner
            placement="home_inline"
            showPreviewPlaceholder
            mediaKind="photo"
            placeholderTitle="Sponsored photo and display banner"
            placeholderHint="Add a partner image banner or Google AdSense slot from Admin under Advertisements."
          />
          <AdSlotBanner
            placement="trending_video"
            showPreviewPlaceholder
            mediaKind="video"
            placeholderTitle="Trending video and YouTube spotlight"
            placeholderHint="Supports YouTube URLs, YouTube Shorts, Vimeo, MP4 streams, and custom thumbnails."
          />
        </div>
        <AdSlotBanner placement="careers_top_banner" />

        {/* 3. Interactive Museum Quiz & Future Games Modular Row */}
        <section aria-label="Interactive heritage quiz and future games" className="space-y-5">
          <div className="grok-rule pt-4">
            <p className="text-xs font-bold text-indigo-700">Interactive quiz and learning</p>
          </div>

          <div className="grid gap-6 lg:grid-cols-12 lg:items-stretch">
            <div className="lg:col-span-7">
              <HeritageQuizCard />
            </div>

            <aside className="grok-dashed-card flex flex-col justify-between p-6 text-left lg:col-span-5">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-100 px-3 py-1 text-xs font-bold text-violet-950">
                    <Gamepad2 size={13} aria-hidden="true" />
                    <span>Games hub</span>
                  </span>
                  <Sparkles size={16} className="text-amber-600" aria-hidden="true" />
                </div>
                <h2 className="mt-3 text-xl font-bold tracking-[-0.02em] text-black">
                  Space ready for more museum games
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  The quiz plays in a compact 10-question round so new heritage challenges and mini-games
                  can sit right here beside it.
                </p>
              </div>

              <div className="mt-5 grid gap-2.5 rounded-[18px] border border-black/[0.08] bg-white p-4 text-xs">
                <p className="font-bold text-black">Quick links</p>
                <div className="flex flex-wrap gap-2">
                  <Link
                    href={ROUTES.employers}
                    className="inline-flex h-8 items-center rounded-full border border-black/15 px-3.5 font-semibold text-black no-underline hover:border-black"
                  >
                    Submit a job
                  </Link>
                  <Link
                    href={ROUTES.careersAccount}
                    className="inline-flex h-8 items-center rounded-full border border-black/15 px-3.5 font-semibold text-black no-underline hover:border-black"
                  >
                    Job alerts
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </section>

        {/* 4. Direct Contact Bento Callout */}
        <section
          id="contact"
          tabIndex={-1}
          aria-labelledby="home-contact-heading"
          className="grok-rule pt-8"
        >
          <div className="dhl-callout-band overflow-hidden rounded-[28px] shadow-sm">
            <div className="grid lg:grid-cols-12 lg:items-stretch">
              <div className="relative min-h-[220px] overflow-hidden lg:col-span-5">
                <img
                  src="/images/heritage-museum-gallery.jpg"
                  alt="Illuminated museum exhibition gallery with arched corridors"
                  width={640}
                  height={420}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex flex-col justify-center p-6 text-left sm:p-8 lg:col-span-7">
                <span className="inline-flex w-fit rounded-full bg-amber-200/80 px-3 py-1 text-xs font-bold text-amber-950">
                  Direct contact
                </span>
                <h2 id="home-contact-heading" className="gallery-h2 mt-2.5 text-black">
                  Contact
                </h2>
                <p className="mt-2 max-w-[65ch] text-sm leading-relaxed text-[#334155]">
                  For museum planning, conservation projects, research collaborations, or feedback on
                  this website, write directly to Akhil T J:
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-4 text-sm">
                  <a
                    href={`mailto:${VERIFIED_PORTFOLIO.contact.email}`}
                    className="heritage-accent-pill inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-bold no-underline"
                  >
                    <Mail size={15} aria-hidden="true" />
                    <span>{VERIFIED_PORTFOLIO.contact.email}</span>
                  </a>
                  <span className="font-medium text-[#334155]">{VERIFIED_PORTFOLIO.location}</span>
                </div>

                <div className="mt-4 flex flex-wrap gap-5 text-xs font-semibold">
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
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
