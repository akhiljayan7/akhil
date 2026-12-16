import Link from "next/link";
import {
  Award,
  BookOpen,
  Compass,
  FileText,
  Gamepad2,
  Landmark,
  Layers,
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
import { PUBLIC_FEATURE_FLAGS } from "@/lib/feature-flags";
import { ROUTES } from "@/lib/routes";

export const dynamic = "force-dynamic";

const HERO_QUICK_CARDS = [
  {
    title: "Portfolio",
    summary: "MA Museology, ICOM membership, and heritage conservation fieldwork.",
    href: ROUTES.portfolio,
    cta: "See the portfolio",
    icon: Landmark,
    topStripe: "from-emerald-600 to-teal-500",
    iconBg: "bg-emerald-100 text-emerald-900",
    featured: false,
  },
  {
    title: "CV and letter tools",
    summary: "Draft academic, museum, conservation, and European CV or letter templates.",
    href: ROUTES.cvBuilder,
    cta: "CV and letter tools",
    icon: FileText,
    topStripe: "from-amber-500 to-orange-500",
    iconBg: "bg-amber-100 text-amber-900",
    featured: false,
  },
  {
    title: "Contact",
    summary: "Direct email, location in Kerala, and verified professional profiles.",
    href: "/#contact",
    cta: "Contact",
    icon: Mail,
    topStripe: "from-indigo-600 to-violet-500",
    iconBg: "bg-indigo-100 text-indigo-900",
    featured: true,
  },
];

const HERITAGE_VISUAL_PLATES = [
  {
    tag: "Museum planning",
    tagClass: "bg-emerald-100 text-emerald-950 border-emerald-300/60",
    linkLabel: "Vazhachal Forest Museum",
    caption: "Forest walkway and waterfall view representing the Vazhachal Forest Museum project",
    href: `${ROUTES.portfolio}#vazhachal`,
    image: "/images/hero-vazhachal-rainforest.jpg",
    alt: "Wooden canopy walkway beside a misty forest waterfall",
    accentBar: "from-emerald-600 to-teal-500",
  },
  {
    tag: "Conservation",
    tagClass: "bg-amber-100 text-amber-950 border-amber-300/60",
    linkLabel: "Manuscript conservation",
    caption: "Palm-leaf manuscripts with conservation pigments, brushes and a magnifying glass",
    href: `${ROUTES.portfolio}#assf-manuscripts`,
    image: "/images/conservation-manuscripts-studio.jpg",
    alt: "Palm-leaf manuscripts arranged with natural pigments, brushes, and a brass magnifying glass",
    accentBar: "from-amber-600 to-orange-500",
  },
  {
    tag: "Exhibitions",
    tagClass: "bg-rose-100 text-rose-950 border-rose-300/60",
    linkLabel: "Museum exhibitions",
    caption: "Exhibition gallery with arched corridors and illuminated display cases",
    href: `${ROUTES.portfolio}#exhibitions`,
    image: "/images/heritage-museum-gallery.jpg",
    alt: "Museum exhibition hall with arched walls and illuminated glass display cases",
    accentBar: "from-rose-600 to-pink-500",
  },
];

export default function HomePage() {
  return (
    <main className="relative">
      {/* 1. DHL-Style Full-Width Colourful Hero Banner + Overlapping Quick-Action Cards */}
      <section aria-labelledby="hero-main-heading" className="relative">
        <div className="dhl-hero-banner relative overflow-hidden text-white">
          <img
            src="/images/hero-vazhachal-rainforest.jpg"
            alt=""
            aria-hidden="true"
            width={1600}
            height={720}
            fetchPriority="high"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-22 mix-blend-luminosity"
          />
          <div className="relative mx-auto max-w-[1440px] px-4 pt-10 pb-20 sm:px-5 sm:pt-14 sm:pb-24">
            <div className="max-w-[75ch] text-left">
              <div className="inline-flex flex-wrap items-center gap-2 rounded-full bg-white/15 px-3.5 py-1 text-xs font-semibold text-white ring-1 ring-white/30">
                <Landmark size={13} aria-hidden="true" />
                <span>Museum planning, heritage practice and career toolkit</span>
              </div>

              <h1
                id="hero-main-heading"
                className="studio-statement mt-4 max-w-[24ch] text-white"
              >
                Akhil T J
              </h1>
              <p className="mt-2.5 text-xl font-bold tracking-[-0.02em] text-amber-200 sm:text-2xl">
                Museologist and heritage professional
              </p>
              <p className="mt-2 max-w-[65ch] text-sm leading-relaxed text-white/90 sm:text-base">
                Portfolio, heritage job listings, and free CV and cover-letter tools.
              </p>

              {/* Compact Symbol-Only Weather & Colour Theme Switcher */}
              <div className="mt-6">
                <AtmosphereQuickStrip />
              </div>
            </div>
          </div>
        </div>

        {/* 3 Overlapping DHL-Style Quick-Action Cards */}
        <div className="relative z-10 mx-auto -mt-12 max-w-[1440px] px-4 sm:px-5">
          <div className="grid gap-4 md:grid-cols-3 md:items-end">
            {HERO_QUICK_CARDS.map((card) => {
              const IconComponent = card.icon;
              return (
                <article
                  key={card.title}
                  className={`colourful-card relative flex flex-col justify-between overflow-hidden rounded-[16px] text-left transition hover:shadow-lg ${
                    card.featured ? "ring-2 ring-amber-400/70 md:-mt-4" : ""
                  }`}
                >
                  {card.featured ? (
                    <span
                      aria-hidden="true"
                      className="absolute top-0 right-0 h-8 w-8 bg-gradient-to-bl from-amber-400 via-amber-300 to-transparent"
                    />
                  ) : null}
                  <div className={`h-1.5 w-full bg-gradient-to-r ${card.topStripe}`} aria-hidden="true" />
                  <div className="p-5">
                    <div className="flex items-center gap-3">
                      <span
                        className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] ${card.iconBg}`}
                      >
                        <IconComponent size={18} aria-hidden="true" />
                      </span>
                      <h2 className="text-base font-bold tracking-[-0.02em] text-black">
                        {card.title}
                      </h2>
                    </div>
                    <p className="mt-2.5 text-xs leading-relaxed text-[#475569]">
                      {card.summary}
                    </p>
                    <p className="mt-3">
                      <Link
                        href={card.href}
                        className="text-xs font-bold text-[var(--accent-forest)] underline underline-offset-4 hover:text-black"
                      >
                        {card.cta}
                      </Link>
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1440px] space-y-10 px-4 py-10 sm:px-5">
        {/* 2. DHL Two-Card Colourful Promo Strip */}
        <section
          aria-label="Profile and quiz highlights"
          className="rounded-[20px] border border-black/[0.08] bg-white/60 p-3 sm:p-4"
        >
          <div className="grid gap-4 md:grid-cols-2">
            {/* Left Warm Colourful Profile Highlight Card */}
            <article className="flex flex-col justify-between gap-4 rounded-[14px] border border-amber-400/50 bg-gradient-to-r from-amber-100 via-amber-50 to-white p-4 text-left sm:flex-row sm:items-center">
              <div className="flex items-center gap-3.5">
                <img
                  src={VERIFIED_PORTFOLIO.portraitImage}
                  alt="Portrait of Akhil T J at an international museum conference"
                  width={68}
                  height={68}
                  fetchPriority="high"
                  className="h-16 w-16 shrink-0 rounded-[12px] border-2 border-white object-cover shadow-sm"
                />
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-bold text-amber-950">Museologist profile</span>
                    <span className="rounded-full bg-emerald-600 px-2 py-0.5 text-[10px] font-bold text-white">
                      ICOM member
                    </span>
                  </div>
                  <p className="mt-0.5 text-sm font-bold text-black">Akhil T J</p>
                  <p className="text-xs text-[#475569]">{VERIFIED_PORTFOLIO.location}</p>
                </div>
              </div>
              <Link
                href={ROUTES.portfolio}
                className="heritage-accent-pill inline-flex shrink-0 items-center justify-center rounded-[10px] px-4 py-2 text-xs font-semibold no-underline"
              >
                See the portfolio
              </Link>
            </article>

            {/* Right Interactive Quiz & Games Highlight Card */}
            <article className="flex flex-col justify-between gap-4 rounded-[14px] border border-indigo-300/60 bg-gradient-to-r from-white via-indigo-50/70 to-emerald-50/60 p-4 text-left sm:flex-row sm:items-center">
              <div className="flex items-center gap-3.5">
                <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-[12px] bg-gradient-to-br from-indigo-600 to-teal-500 text-white shadow-sm">
                  <Gamepad2 size={24} aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-bold text-indigo-800">Museum learning game</p>
                  <p className="mt-0.5 text-sm font-bold text-black">
                    Museum and heritage quiz
                  </p>
                  <p className="text-xs text-[#475569]">
                    Shuffled 10-question rounds with instant feedback.
                  </p>
                </div>
              </div>
              <a
                href="#games"
                className="inline-flex shrink-0 items-center justify-center rounded-[10px] border border-indigo-600/30 bg-white px-4 py-2 text-xs font-bold text-indigo-900 no-underline hover:border-indigo-700"
              >
                Play quiz
              </a>
            </article>
          </div>
        </section>

        {/* 3. DHL Alternating Split Feature Band A — Portfolio Practice + Vazhachal Visual */}
        <section aria-labelledby="offers-heading" className="grid gap-6 lg:grid-cols-12 lg:items-center">
          <div className="colourful-card relative z-10 overflow-hidden rounded-[20px] text-left lg:col-span-7 lg:-mr-8">
            <div className="h-1.5 w-full bg-gradient-to-r from-emerald-600 via-teal-500 to-amber-500" aria-hidden="true" />
            <div className="p-6 sm:p-8">
              <span className="inline-flex rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-950">
                Profile
              </span>
              <h2 id="offers-heading" className="gallery-h2 mt-2.5 text-black">
                What this website offers
              </h2>
              <p className="mt-2.5 max-w-[65ch] text-sm leading-relaxed text-[#334155]">
                Explore my MA Museology, 6th position background, 27th ICOM General Conference
                attendance in Dubai in November 2025, detailed project report (DPR) planning for the
                Vazhachal Forest Museum, and fieldwork across cultural institutions.
              </p>

              {/* DHL-Style 2x2 Coloured Icon Highlights Grid */}
              <div className="mt-5 rounded-[14px] border border-black/[0.08] bg-slate-50/90 p-4">
                <p className="text-xs font-bold text-slate-900">Academic and fieldwork experience</p>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  <div className="flex items-start gap-2.5">
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] bg-emerald-500 text-white">
                      <Award size={15} aria-hidden="true" />
                    </span>
                    <span className="text-xs font-medium text-slate-800">
                      MA Museology, 6th position
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] bg-teal-600 text-white">
                      <Compass size={15} aria-hidden="true" />
                    </span>
                    <span className="text-xs font-medium text-slate-800">
                      Vazhachal Forest Museum DPR
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] bg-amber-500 text-white">
                      <ScrollText size={15} aria-hidden="true" />
                    </span>
                    <span className="text-xs font-medium text-slate-800">
                      Acharya Shanti Sagar Foundation (ASSF)
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] bg-indigo-600 text-white">
                      <UserCheck size={15} aria-hidden="true" />
                    </span>
                    <span className="text-xs font-medium text-slate-800">
                      Deccan College and PAMA Institute
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-5">
                <Link
                  href={ROUTES.portfolio}
                  className="heritage-accent-pill inline-flex w-full items-center justify-center rounded-[10px] px-5 py-3 text-sm font-bold no-underline sm:w-auto"
                >
                  See the portfolio
                </Link>
              </div>
            </div>
          </div>

          <figure className="overflow-hidden rounded-[20px] border border-black/10 bg-white shadow-sm lg:col-span-5">
            <img
              src="/images/hero-vazhachal-rainforest.jpg"
              alt="Forest walkway leading toward a waterfall in a misty tropical canopy"
              width={720}
              height={540}
              loading="lazy"
              className="aspect-[16/11] w-full object-cover"
            />
            <figcaption className="border-t border-black/[0.08] bg-white px-4 py-3 text-left text-xs leading-relaxed text-[#475569]">
              Forest walkway artwork representing the Vazhachal Forest Museum planning project.
            </figcaption>
          </figure>
        </section>

        <AdSlotBanner placement="careers_top_banner" />

        {/* 4. DHL Alternating Split Feature Band B — Visual Left + CV & Letter Toolkit Right */}
        <section aria-labelledby="toolkit-heading" className="grid gap-6 lg:grid-cols-12 lg:items-center">
          <figure className="order-2 overflow-hidden rounded-[20px] border border-black/10 bg-white shadow-sm lg:order-1 lg:col-span-5">
            <img
              src="/images/conservation-manuscripts-studio.jpg"
              alt="Palm-leaf manuscripts arranged beside mineral pigment dishes and conservation brushes"
              width={720}
              height={540}
              loading="lazy"
              className="aspect-[16/11] w-full object-cover"
            />
            <figcaption className="border-t border-black/[0.08] bg-white px-4 py-3 text-left text-xs leading-relaxed text-[#475569]">
              Conservation studio table artwork representing manuscript documentation and care.
            </figcaption>
          </figure>

          <div className="colourful-card relative z-10 order-1 overflow-hidden rounded-[20px] text-left lg:order-2 lg:col-span-7 lg:-ml-8">
            <div className="h-1.5 w-full bg-gradient-to-r from-amber-500 via-rose-500 to-violet-600" aria-hidden="true" />
            <div className="p-6 sm:p-8">
              <span className="inline-flex rounded-full bg-indigo-100 px-3 py-1 text-xs font-bold text-indigo-950">
                Career toolkit
              </span>
              <h2 id="toolkit-heading" className="gallery-h2 mt-2.5 text-black">
                CV and letter tools
              </h2>
              <p className="mt-2.5 max-w-[65ch] text-sm leading-relaxed text-[#334155]">
                Draft academic, museum, conservation, and European-style CVs alongside cover letters,
                voluntary service motivation letters, statements of purpose, and application emails
                with live preview, copy, and PDF export.
              </p>

              <div className="mt-5 rounded-[14px] border border-black/[0.08] bg-slate-50/90 p-4">
                <p className="text-xs font-bold text-slate-900">Document formats included</p>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  <div className="flex items-start gap-2.5">
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] bg-indigo-600 text-white">
                      <FileText size={15} aria-hidden="true" />
                    </span>
                    <span className="text-xs font-medium text-slate-800">
                      Academic and museum CVs
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] bg-rose-600 text-white">
                      <Layers size={15} aria-hidden="true" />
                    </span>
                    <span className="text-xs font-medium text-slate-800">
                      Conservation and European CVs
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] bg-amber-500 text-white">
                      <PenLine size={15} aria-hidden="true" />
                    </span>
                    <span className="text-xs font-medium text-slate-800">
                      Cover and motivation letters
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] bg-teal-600 text-white">
                      <BookOpen size={15} aria-hidden="true" />
                    </span>
                    <span className="text-xs font-medium text-slate-800">
                      Statements of purpose and PDF export
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  href={ROUTES.cvBuilder}
                  className="heritage-accent-pill inline-flex items-center justify-center gap-1.5 rounded-[10px] px-5 py-3 text-sm font-bold no-underline"
                >
                  <FileText size={15} aria-hidden="true" />
                  <span>CV and letter tools</span>
                </Link>
                <Link
                  href={ROUTES.letterBuilder}
                  className="inline-flex items-center justify-center gap-1.5 rounded-[10px] border border-black/15 bg-white px-4 py-3 text-sm font-bold text-black no-underline hover:border-black"
                >
                  <PenLine size={15} aria-hidden="true" />
                  <span>Cover and motivation letters</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 5. Compact Quiz & Modular Future Games Row */}
        <section aria-label="Interactive heritage quiz and game modules" className="grid gap-6 lg:grid-cols-12 lg:items-stretch">
          <div className="lg:col-span-7">
            <HeritageQuizCard />
          </div>

          <aside className="colourful-card flex flex-col justify-between overflow-hidden rounded-[18px] text-left lg:col-span-5">
            <div className="h-1.5 w-full bg-gradient-to-r from-violet-600 via-pink-500 to-amber-500" aria-hidden="true" />
            <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
              <div>
                <span className="inline-flex items-center gap-1 rounded-full bg-violet-100 px-3 py-1 text-xs font-bold text-violet-950">
                  <Sparkles size={12} aria-hidden="true" />
                  <span>Games and learning space</span>
                </span>
                <h2 className="mt-2.5 text-lg font-bold tracking-[-0.02em] text-black">
                  Heritage resources and future games
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-[#475569]">
                  The quiz sits in a compact modular card so additional interactive museum games can
                  be added alongside it without crowding the homepage.
                </p>
              </div>

              <div className="mt-4 space-y-2.5 rounded-[12px] border border-black/[0.08] bg-white/80 p-3.5 text-xs">
                <p className="font-bold text-black">Helpful links while you explore</p>
                <div className="flex flex-wrap gap-3 font-semibold">
                  <Link href={ROUTES.resources} className="text-[var(--accent-forest)] underline">
                    Career resources
                  </Link>
                  <Link href={ROUTES.employers} className="text-black underline">
                    Submit a job
                  </Link>
                  <Link href={ROUTES.careersAccount} className="text-black underline">
                    Job alerts
                  </Link>
                </div>
              </div>
            </div>
          </aside>
        </section>

        {/* 6. DHL Colourful Business Callout Band -> Direct Contact Section */}
        <section
          id="contact"
          tabIndex={-1}
          aria-labelledby="home-contact-heading"
          className="dhl-callout-band overflow-hidden rounded-[20px] shadow-sm"
        >
          <div className="grid lg:grid-cols-12 lg:items-stretch">
            <div className="relative min-h-[200px] overflow-hidden lg:col-span-5">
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
                  className="heritage-accent-pill inline-flex items-center gap-2 rounded-[10px] px-4 py-2.5 font-bold no-underline"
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
        </section>

        {/* 7. DHL 3-Column Visual Editorial Cards Row */}
        <section aria-label="Selected project areas" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {HERITAGE_VISUAL_PLATES.map((plate, index) => (
            <article
              key={plate.linkLabel}
              className="colourful-card flex flex-col overflow-hidden rounded-[16px] text-left text-black transition hover:shadow-md"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-900">
                <img
                  src={plate.image}
                  alt={plate.alt}
                  width={640}
                  height={400}
                  loading={index === 0 ? undefined : "lazy"}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between gap-3 p-4">
                <div>
                  <span
                    className={`inline-flex rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${plate.tagClass}`}
                  >
                    {plate.tag}
                  </span>
                  <p className="mt-2 text-xs leading-relaxed text-[#475569]">{plate.caption}</p>
                </div>
                <Link
                  href={plate.href}
                  className="text-sm font-bold tracking-[-0.02em] text-black underline underline-offset-4 hover:text-[var(--accent-forest)]"
                >
                  {plate.linkLabel}
                </Link>
              </div>
              <div aria-hidden="true" className={`h-1.5 w-full bg-gradient-to-r ${plate.accentBar}`} />
            </article>
          ))}
        </section>
      </div>

      {PUBLIC_FEATURE_FLAGS.showHomepageJobsAndSearch ? (
        <section className="mx-auto max-w-[1440px] px-4 pt-4 pb-8 sm:px-5">
          <AdSlotBanner placement="home_inline" />
        </section>
      ) : null}
    </main>
  );
}
