import Link from "next/link";
import { AdSlotBanner } from "@/components/monetisation/AdSlotBanner";
import { VERIFIED_PORTFOLIO } from "@/data/verified-profile";
import { ROUTES } from "@/lib/routes";

const SMALL_FOCUS_AREAS = [
  { label: "Museum planning", href: `${ROUTES.portfolio}#vazhachal` },
  { label: "Manuscript conservation", href: `${ROUTES.portfolio}#assf-manuscripts` },
  { label: "Exhibitions", href: `${ROUTES.portfolio}#exhibitions` },
  { label: "Heritage careers", href: ROUTES.jobs },
  { label: "CV & Letter tools", href: ROUTES.cvBuilder },
];

export default function HomePage() {
  return (
    <main className="bg-white text-black">
      {/* 1. Compact Akhil TJ Hero: Brief Intro + What Is Inside This Website + Compact Name Tag */}
      <section className="mx-auto max-w-[1440px] px-5 pt-8 pb-12 sm:pt-12 sm:pb-16">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-8">
            <h1 className="studio-statement text-black">
              I am Akhil TJ, a museologist and heritage professional.{" "}
              <span className="text-[#6e6e6e]">
                Inside this website: my verified portfolio, international heritage job
                notifications, and free CV and application letter builders.
              </span>
            </h1>
          </div>

          {/* Compact Name-Tag Style Profile Card (Modest pass photo instead of oversized portrait) */}
          <div className="flex lg:col-span-4 lg:justify-end">
            <div className="w-full max-w-[330px] rounded-[12px] border border-black/[0.08] bg-[#fafafa] p-4">
              <div className="flex items-center justify-between border-b border-black/[0.06] pb-2 text-[11px] font-medium text-[#6e6e6e]">
                <span>akhiltj.in · Name tag</span>
                <span>ICOM Member</span>
              </div>

              <div className="mt-3 flex items-center gap-3.5">
                <img
                  src={VERIFIED_PORTFOLIO.portraitImage}
                  alt={VERIFIED_PORTFOLIO.fullName}
                  width={64}
                  height={64}
                  fetchPriority="high"
                  className="h-16 w-16 shrink-0 rounded-[8px] border border-black/[0.08] object-cover"
                />
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold tracking-[-0.02em] text-black">
                    {VERIFIED_PORTFOLIO.fullName}
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-[#6e6e6e]">
                    Museologist &amp; Heritage Professional
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#6e6e6e]">
                    {VERIFIED_PORTFOLIO.location}
                  </p>
                </div>
              </div>

              <div className="mt-3 flex items-center gap-4 border-t border-black/[0.06] pt-2.5 text-xs font-medium">
                <Link href={ROUTES.portfolio} className="text-black no-underline hover:underline">
                  Portfolio →
                </Link>
                <Link href={ROUTES.jobs} className="text-[#6e6e6e] no-underline hover:text-black">
                  Jobs →
                </Link>
                <Link
                  href={`${ROUTES.portfolio}#contact`}
                  className="text-[#6e6e6e] no-underline hover:text-black"
                >
                  Contact →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. What This Website Is — Flowing Text Sections Interspersed with Ad Photos & Trending Video Panels */}
      <section className="mx-auto max-w-[1440px] space-y-12 border-t border-black/[0.08] px-5 py-12">
        {/* Text Block A: Portfolio Overview */}
        <div className="grid gap-6 md:grid-cols-12 md:items-baseline">
          <div className="md:col-span-4">
            <h2 className="gallery-h2 text-black">What this website offers</h2>
            <p className="mt-1 text-xs text-[#6e6e6e]">One single domain at akhiltj.in</p>
          </div>
          <div className="space-y-3 text-sm leading-relaxed text-[#444] md:col-span-8">
            <p>
              <strong className="text-black">Personal Museology Portfolio:</strong> Explore my
              completed MA in Museology (6th position), ICOM conference attendance in Dubai (2025),
              museum planning Detailed Project Report for Vazhachal Forest Museum, conservation work
              with Acharya Shanti Sagar Foundation (ASSF) and Deccan College, and research at PAMA
              Institute.{" "}
              <Link href={ROUTES.portfolio} className="font-medium text-black underline">
                Open portfolio dossier →
              </Link>
            </p>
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
        <div className="grid gap-6 border-t border-black/[0.06] pt-10 md:grid-cols-12 md:items-baseline">
          <div className="md:col-span-4">
            <h3 className="text-lg font-semibold tracking-[-0.02em] text-black">
              International Heritage Careers
            </h3>
          </div>
          <div className="space-y-3 text-sm leading-relaxed text-[#444] md:col-span-8">
            <p>
              <strong className="text-black">Verified Opportunity Index:</strong> Search museums,
              archaeology, conservation, archives, libraries, and heritage research roles globally —
              including fellowships, internships, scholarships, volunteering, FSJ Kultur, and BFD
              placements, alongside employer submissions and candidate job alerts.{" "}
              <Link href={ROUTES.jobs} className="font-medium text-black underline">
                Browse job notifications →
              </Link>
            </p>
          </div>
        </div>

        {/* Ad Panel 2 & 3: Dual Partner Photo Ad + Trending News / Video Player Within Text */}
        <div className="grid gap-[10px] lg:grid-cols-2">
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
        <div className="grid gap-6 border-t border-black/[0.06] pt-10 md:grid-cols-12 md:items-baseline">
          <div className="md:col-span-4">
            <h3 className="text-lg font-semibold tracking-[-0.02em] text-black">
              Free CV &amp; Letter Builders
            </h3>
          </div>
          <div className="space-y-3 text-sm leading-relaxed text-[#444] md:col-span-8">
            <p>
              <strong className="text-black">Ready-to-Export Templates:</strong> Draft Academic,
              Museum Professional, Conservation, and European-style CVs alongside Cover Letters,
              FSJ/BFD Motivation Letters, Statements of Purpose, and Direct Application Emails with
              instant copy and PDF export.{" "}
              <Link href={ROUTES.cvBuilder} className="font-medium text-black underline">
                CV Builder →
              </Link>{" "}
              ·{" "}
              <Link href={ROUTES.letterBuilder} className="font-medium text-black underline">
                Letter Builder →
              </Link>
            </p>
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

      {/* 3. Small, Compact Focus Areas Strip */}
      <section className="mx-auto max-w-[1440px] border-t border-black/[0.08] px-5 py-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-xs font-semibold text-[#6e6e6e]">Focus areas</h2>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium sm:text-sm">
            {SMALL_FOCUS_AREAS.map((area) => (
              <li key={area.label}>
                <Link href={area.href} className="text-black no-underline hover:text-[#6e6e6e]">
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
