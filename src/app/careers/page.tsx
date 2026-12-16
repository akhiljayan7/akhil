import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Search } from "lucide-react";
import { AdSlotBanner } from "@/components/monetisation/AdSlotBanner";
import { HERITAGE_CAREER_CATEGORIES } from "@/data/career-categories";
import { OPPORTUNITY_TYPES } from "@/lib/careers/validation";
import { PUBLIC_FEATURE_FLAGS } from "@/lib/feature-flags";
import { ROUTES } from "@/lib/routes";

export const metadata: Metadata = {
  title: { absolute: "Heritage jobs | Akhil T J" },
  description:
    "Museum, conservation, archaeology, archive, fellowship, and volunteer placements in Europe (FSJ and BFD) curated on Akhil T J's heritage job board.",
};

export default function CareersHubPage() {
  if (!PUBLIC_FEATURE_FLAGS.showCareersHubPage) {
    redirect(ROUTES.jobs);
  }

  return (
    <main className="mx-auto max-w-[1440px] px-5 py-12 sm:py-16">
      {/* Studio Statement & Minimal Search */}
      <section className="pb-12">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8">
            <h1 className="studio-statement scene-hero-text">
              International heritage &amp; museum careers.{" "}
              <span className="scene-hero-sub">
                Verified positions, fellowships, internships, and European FSJ/BFD placements.
              </span>
            </h1>
          </div>
          <div className="lg:col-span-4">
            <div className="colourful-card overflow-hidden rounded-[16px]">
              <img
                src="/images/kerala-monsoon-courtyard.jpg"
                alt="Traditional Kerala courtyard bathed in twilight rain and brass lantern glow"
                width={640}
                height={360}
                fetchPriority="high"
                className="aspect-[16/9] w-full object-cover"
              />
            </div>
          </div>
        </div>

        <search className="mt-10">
          <form
            action={ROUTES.jobs}
            method="GET"
            className="colourful-card grid gap-3 rounded-[14px] p-3.5 sm:grid-cols-12"
          >
            <div className="sm:col-span-5">
              <label htmlFor="hub-q" className="visually-hidden">
                Search keywords
              </label>
              <div className="relative">
                <Search
                  size={16}
                  className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-[#6e6e6e]"
                  aria-hidden="true"
                />
                <input
                  id="hub-q"
                  name="q"
                  type="search"
                  placeholder="Role, conservation, institution..."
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
                className="heritage-accent-pill min-h-[46px] w-full rounded-[10px] px-4 py-2 text-sm font-semibold transition hover:opacity-90"
              >
                Search
              </button>
            </div>
          </form>
        </search>

        <div className="scene-hero-sub mt-4 flex flex-wrap items-center justify-between gap-3 text-xs">
          <span>Verified official links only · Zero unauthorised scraping</span>
          <div className="flex flex-wrap gap-6">
            <Link href={ROUTES.jobs} className="scene-hero-text font-semibold hover:underline">
              Open notifications directory →
            </Link>
            <Link href={ROUTES.disclosures} className="hover:underline">
              Editorial policy
            </Link>
          </div>
        </div>
      </section>

      {/* Inline Video & Partner Ad Space Within Careers Text */}
      <section className="py-8">
        <div className="grid gap-[10px] lg:grid-cols-2">
          <AdSlotBanner
            placement="careers_top_banner"
            showPreviewPlaceholder
            mediaKind="photo"
            placeholderTitle="Sponsored career display & AdSense banner"
            placeholderHint="Visible banner/photo ad placement within the heritage careers hub."
          />
          <AdSlotBanner
            placement="trending_video"
            showPreviewPlaceholder
            mediaKind="video"
            placeholderTitle="Trending news & museum sector video space"
            placeholderHint="Inline 16:9 player for trending museum sector clips or sponsored partner videos."
          />
        </div>
      </section>

      {/* Clean Asymmetric Lists: Formats & Disciplines */}
      <section className="grid gap-6 py-8 lg:grid-cols-12">
        <div className="colourful-card rounded-[18px] p-6 sm:p-8 lg:col-span-6">
          <h2 className="gallery-h2 text-black">Opportunity formats</h2>
          <p className="mt-2 text-sm text-[#475569]">
            Filter directly by appointment type, including FSJ Kultur and BFD roles.
          </p>

          <div className="mt-6 divide-y divide-black/[0.06]">
            {OPPORTUNITY_TYPES.map((opt) => (
              <Link
                key={opt.value}
                href={`${ROUTES.jobs}?type=${opt.value}`}
                className="group flex items-baseline justify-between gap-4 py-3.5 no-underline"
              >
                <div>
                  <span className="text-base font-semibold tracking-[-0.02em] text-black group-hover:text-black/60">
                    {opt.label}
                  </span>
                  <p className="mt-0.5 text-xs text-[#6e6e6e]">{opt.description}</p>
                </div>
                <span className="shrink-0 text-xs text-black/40 group-hover:text-black">→</span>
              </Link>
            ))}
          </div>
        </div>

        <div className="colourful-card rounded-[18px] p-6 sm:p-8 lg:col-span-6">
          <h2 className="gallery-h2 text-black">Heritage sectors</h2>
          <p className="mt-2 text-sm text-[#475569]">
            Explore opportunities organized across museum curation, preservation, and research.
          </p>

          <div className="mt-6 divide-y divide-black/[0.06]">
            {HERITAGE_CAREER_CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                href={`${ROUTES.jobs}?category=${cat.slug}`}
                className="group flex items-baseline justify-between gap-4 py-3.5 no-underline"
              >
                <div>
                  <span className="text-base font-semibold tracking-[-0.02em] text-black group-hover:text-black/60">
                    {cat.name}
                  </span>
                  <p className="mt-0.5 text-xs text-[#6e6e6e]">{cat.description}</p>
                </div>
                <span className="shrink-0 text-xs text-black/40 group-hover:text-black">→</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Colourful Utility Pair */}
      <section className="grid gap-4 pt-4 lg:grid-cols-12">
        <div className="colourful-card rounded-[18px] p-8 sm:p-10 lg:col-span-7">
          <h2 className="gallery-h2 text-black">CV, Letter &amp; Resource Guides</h2>
          <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-[#475569]">
            Prepare tailored Academic, Museum, Conservation, or European-style CVs alongside Cover,
            Motivation, and Statement of Purpose templates with PDF export.
          </p>
          <div className="mt-6 flex flex-wrap gap-6 text-sm font-medium">
            <Link href={ROUTES.cvBuilder} className="text-black no-underline hover:underline">
              CV Builder →
            </Link>
            <Link href={ROUTES.letterBuilder} className="text-black no-underline hover:underline">
              Letter Builder →
            </Link>
            <Link href={ROUTES.resources} className="text-[#6e6e6e] no-underline hover:text-black">
              Career guides →
            </Link>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-[18px] bg-gradient-to-br from-emerald-950 via-teal-900 to-indigo-950 p-8 text-white shadow-md sm:p-10 lg:col-span-5">
          <div>
            <h2 className="gallery-h2 text-white">Institutions &amp; alerts</h2>
            <p className="mt-2 text-sm leading-relaxed text-white/60">
              Submit an official heritage opportunity for moderation, or manage your saved job
              watchlist and email notifications.
            </p>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-4 text-xs font-medium">
            <Link
              href={ROUTES.employers}
              className="rounded-[10px] bg-white px-4 py-2.5 text-black no-underline transition hover:bg-white/90"
            >
              Submit Institutional Listing
            </Link>
            <Link
              href={ROUTES.careersAccount}
              className="py-2 text-white/70 no-underline hover:text-white"
            >
              Saved Jobs &amp; Alerts →
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
