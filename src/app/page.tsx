import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Music2, PlayCircle } from "lucide-react";
import { AdSlotBanner } from "@/components/monetisation/AdSlotBanner";
import { VERIFIED_PORTFOLIO } from "@/data/verified-profile";
import { isSafeHttpUrl } from "@/lib/careers/validation";
import { normalizeVacancySearchParams, searchVacancies } from "@/lib/careers/vacancies-repository";
import { ROUTES, SITE_URL } from "@/lib/routes";
import { getSiteStudioConfig } from "@/lib/studio/site-studio";

export const metadata: Metadata = {
  title: { absolute: "Akhil T J — Museologist, Portfolio & Heritage Jobs" },
  description:
    "Official website of Akhil Thattaruparambil Jayan (Akhil T J), museologist and heritage professional. Portfolio and international heritage job listings.",
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    title: "Akhil T J — Museologist, Portfolio & Heritage Jobs",
    description:
      "Portfolio of Akhil Thattaruparambil Jayan (Akhil T J) and international heritage and museum job listings.",
    images: [
      {
        url: "/images/heritage-museum-gallery.jpg",
        width: 1200,
        height: 630,
        alt: "Akhil T J — Museology portfolio and heritage job listings",
      },
    ],
  },
};

export const dynamic = "force-dynamic";

const PORTFOLIO_SHOWCASE = [
  {
    tag: "Museum planning",
    title: "Vazhachal Forest Museum",
    summary:
      "Detailed project report (DPR) converting an interpretation centre into a natural history museum.",
    href: `${ROUTES.portfolio}#vazhachal`,
    image: "/images/hero-vazhachal-rainforest.jpg",
    alt: "Wooden canopy walkway beside a misty forest waterfall",
  },
  {
    tag: "Conservation",
    title: "ASSF manuscript conservation",
    summary:
      "Documentation and conservation practice across paintings, paper, and palm-leaf manuscripts.",
    href: `${ROUTES.portfolio}#assf-manuscripts`,
    image: "/images/conservation-manuscripts-studio.jpg",
    alt: "Palm-leaf manuscripts arranged with natural pigments and brushes",
  },
  {
    tag: "Exhibitions & outreach",
    title: "Museum exhibitions and curation",
    summary:
      "Exhibition design, academic installations, and public heritage interpretation in Kerala.",
    href: `${ROUTES.portfolio}#exhibitions`,
    image: "/images/heritage-museum-gallery.jpg",
    alt: "Illuminated museum gallery hall with arched passages",
  },
];

function getEmbedUrl(rawUrl: string): string | null {
  try {
    const parsed = new URL(rawUrl);
    const host = parsed.hostname.replace(/^www\./, "").toLowerCase();
    if (host === "youtu.be") {
      const id = parsed.pathname.split("/").filter(Boolean)[0];
      return id ? `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}` : null;
    }
    if (host === "youtube.com" || host === "m.youtube.com" || host === "youtube-nocookie.com") {
      if (parsed.pathname.startsWith("/watch")) {
        const id = parsed.searchParams.get("v");
        return id ? `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}` : null;
      }
      const parts = parsed.pathname.split("/").filter(Boolean);
      if ((parts[0] === "shorts" || parts[0] === "embed" || parts[0] === "live") && parts[1]) {
        return `https://www.youtube-nocookie.com/embed/${encodeURIComponent(parts[1])}`;
      }
    }
    if (host === "vimeo.com" || host === "player.vimeo.com") {
      const parts = parsed.pathname.split("/").filter(Boolean);
      const id = parts[parts.length - 1];
      if (id && /^\d+$/.test(id)) {
        return `https://player.vimeo.com/video/${id}`;
      }
    }
  } catch {
    return null;
  }
  return null;
}

export default async function HomePage() {
  const [studio, jobsResult] = await Promise.all([
    getSiteStudioConfig(),
    searchVacancies(normalizeVacancySearchParams({ pageSize: "4" })),
  ]);

  const latestJobs = jobsResult.vacancies.slice(0, 4);
  const hasVideo =
    studio.showVideoSection && studio.featuredVideoUrl && isSafeHttpUrl(studio.featuredVideoUrl);
  const embedVideoUrl = hasVideo ? getEmbedUrl(studio.featuredVideoUrl) : null;
  const videoPoster =
    studio.featuredVideoThumbnail && isSafeHttpUrl(studio.featuredVideoThumbnail)
      ? studio.featuredVideoThumbnail
      : undefined;
  const hasAudio =
    studio.showAudioSection && studio.featuredAudioUrl && isSafeHttpUrl(studio.featuredAudioUrl);

  return (
    <main className="mx-auto max-w-[1280px] space-y-12 px-4 pt-6 pb-12 sm:space-y-16 sm:px-6 sm:pt-10">
      {/* 1. Editorial Studio Hero Bento */}
      <section aria-labelledby="hero-main-heading" className="grid gap-4 lg:grid-cols-12">
        <div className="studio-tile flex min-w-0 flex-col justify-between rounded-2xl p-6 sm:p-10 lg:col-span-7">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.08em] text-[var(--text-muted)]">
              {VERIFIED_PORTFOLIO.location} · ICOM Member
            </p>
            <h1
              id="hero-main-heading"
              className="mt-4 text-[2.75rem] leading-[0.95] font-bold tracking-[-0.04em] text-[var(--text-ink)] sm:text-[4rem] lg:text-[4.75rem]"
            >
              {studio.heroTitle}
            </h1>
            <p className="mt-4 max-w-[46ch] text-base leading-relaxed text-[var(--text-muted)] sm:text-lg">
              <span className="font-medium text-[var(--text-ink)]">{studio.heroSubtitle}.</span>{" "}
              {studio.heroDescription}
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href={ROUTES.portfolio}
              className="heritage-accent-pill inline-flex h-11 items-center justify-center rounded-full px-6 text-sm font-semibold no-underline transition hover:opacity-90"
            >
              View portfolio
            </Link>
            <Link
              href={ROUTES.jobs}
              className="inline-flex h-11 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-stone)] px-6 text-sm font-semibold text-[var(--text-ink)] no-underline transition hover:border-[var(--text-muted)]"
            >
              Job listings
            </Link>
          </div>
        </div>

        {/* Studio Identity & Portrait Card */}
        <aside className="studio-tile flex min-w-0 flex-col justify-between rounded-2xl p-6 sm:p-8 lg:col-span-5">
          <div className="flex items-start gap-4">
            <img
              src={VERIFIED_PORTFOLIO.portraitImage}
              alt={`Portrait of ${VERIFIED_PORTFOLIO.fullName}`}
              width={112}
              height={112}
              fetchPriority="high"
              className="h-24 w-24 shrink-0 rounded-xl border border-[var(--border-stone)] object-cover sm:h-28 sm:w-28"
            />
            <div className="min-w-0">
              <span className="inline-flex rounded-full border border-[var(--border-strong)] bg-[var(--bg-stone)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--studio-accent)]">
                ICOM Member
              </span>
              <p className="mt-2 text-lg leading-snug font-bold tracking-[-0.02em] text-[var(--text-ink)]">
                {VERIFIED_PORTFOLIO.fullName}
              </p>
              <p className="mt-1 text-xs text-[var(--text-muted)]">MA Museology</p>
            </div>
          </div>

          <dl className="mt-6 grid grid-cols-2 gap-3 border-t border-[var(--border-stone)] pt-5 text-xs">
            <div>
              <dt className="text-[var(--text-muted)]">Museum planning</dt>
              <dd className="mt-0.5 font-semibold text-[var(--text-ink)]">Vazhachal DPR</dd>
            </div>
            <div>
              <dt className="text-[var(--text-muted)]">Conservation</dt>
              <dd className="mt-0.5 font-semibold text-[var(--text-ink)]">ASSF &amp; Deccan College</dd>
            </div>
            <div>
              <dt className="text-[var(--text-muted)]">Research</dt>
              <dd className="mt-0.5 font-semibold text-[var(--text-ink)]">PAMA Institute</dd>
            </div>
            <div>
              <dt className="text-[var(--text-muted)]">Conference</dt>
              <dd className="mt-0.5 font-semibold text-[var(--text-ink)]">27th ICOM Dubai 2025</dd>
            </div>
          </dl>
        </aside>
      </section>

      {/* 2. Selected Portfolio Works */}
      {studio.showPortfolioSection ? (
        <section aria-labelledby="selected-works-heading" className="space-y-4">
          <div className="flex items-baseline justify-between gap-4">
            <h2
              id="selected-works-heading"
              className="text-sm font-bold uppercase tracking-[0.06em] text-[var(--text-ink)] sm:text-base"
            >
              Selected portfolio
            </h2>
            <Link
              href={ROUTES.portfolio}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--text-muted)] no-underline hover:text-[var(--text-ink)]"
            >
              <span>Full portfolio</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {PORTFOLIO_SHOWCASE.map((item, idx) => (
              <Link
                key={item.title}
                href={item.href}
                className="studio-tile group flex flex-col justify-between overflow-hidden rounded-2xl p-4 no-underline transition hover:border-[var(--border-strong)]"
              >
                <div>
                  <div className="overflow-hidden rounded-xl border border-[var(--border-stone)] bg-black">
                    <img
                      src={item.image}
                      alt={item.alt}
                      width={560}
                      height={340}
                      loading={idx === 0 ? undefined : "lazy"}
                      className="aspect-[16/10] w-full object-cover transition duration-300 group-hover:scale-[1.02]"
                    />
                  </div>
                  <p className="mt-3.5 text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--studio-accent)]">
                    {item.tag}
                  </p>
                  <h3 className="mt-1 text-base font-bold tracking-[-0.02em] text-[var(--text-ink)]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-muted)]">
                    {item.summary}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      {/* 3. Heritage Job Listings Preview */}
      {studio.showJobsPreviewSection ? (
        <section aria-labelledby="jobs-preview-heading" className="space-y-4">
          <div className="flex items-baseline justify-between gap-4">
            <h2
              id="jobs-preview-heading"
              className="text-sm font-bold uppercase tracking-[0.06em] text-[var(--text-ink)] sm:text-base"
            >
              Heritage job listings
            </h2>
            <Link
              href={ROUTES.jobs}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--text-muted)] no-underline hover:text-[var(--text-ink)]"
            >
              <span>All job listings</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </div>

          <div className="studio-tile overflow-hidden rounded-2xl">
            {latestJobs.length === 0 ? (
              <div className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm font-semibold text-[var(--text-ink)]">
                    Museum, conservation, archive, and fellowship directory
                  </p>
                  <p className="mt-1 text-xs text-[var(--text-muted)]">
                    Search active roles by country, sector, and deadline or submit an institutional vacancy.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Link
                    href={ROUTES.jobs}
                    className="heritage-accent-pill inline-flex h-10 items-center rounded-full px-5 text-xs font-semibold no-underline"
                  >
                    Open job directory
                  </Link>
                  <Link
                    href={ROUTES.employers}
                    className="inline-flex h-10 items-center rounded-full border border-[var(--border-strong)] px-4 text-xs font-semibold text-[var(--text-ink)] no-underline hover:bg-[var(--bg-stone)]"
                  >
                    Submit a job
                  </Link>
                </div>
              </div>
            ) : (
              <div className="divide-y divide-[var(--border-stone)]">
                {latestJobs.map((job) => (
                  <Link
                    key={job.id}
                    href={`${ROUTES.jobs}/${job.slug}`}
                    className="grid gap-2 px-5 py-4 text-left no-underline transition hover:bg-[var(--bg-stone)] sm:grid-cols-12 sm:items-center sm:gap-4"
                  >
                    <div className="sm:col-span-5">
                      <p className="text-sm font-semibold text-[var(--text-ink)]">{job.title}</p>
                      <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                        {job.institution_name || job.institution_name_override || "Heritage Institution"}
                      </p>
                    </div>
                    <p className="text-xs text-[var(--text-muted)] sm:col-span-3">
                      {job.city ? `${job.city}, ${job.country}` : job.country}
                    </p>
                    <p className="text-xs text-[var(--text-muted)] sm:col-span-2">
                      {job.is_rolling_deadline ? "Open deadline" : job.deadline_at || "Active"}
                    </p>
                    <div className="flex justify-start sm:col-span-2 sm:justify-end">
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--studio-accent)]">
                        <span>Details</span>
                        <ArrowUpRight size={13} aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>
      ) : null}

      {/* 4. Featured Video & Audio Media (Managed from Admin Studio) */}
      {hasVideo || hasAudio ? (
        <section aria-label="Featured media" className="grid gap-4 lg:grid-cols-12">
          {hasVideo ? (
            <article
              className={`studio-tile rounded-2xl p-5 ${hasAudio ? "lg:col-span-7" : "lg:col-span-12"}`}
            >
              <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.06em] text-[var(--studio-accent)]">
                <PlayCircle size={15} aria-hidden="true" />
                <span>{studio.featuredVideoTitle || "Featured video"}</span>
              </div>
              {embedVideoUrl ? (
                <div className="overflow-hidden rounded-xl border border-[var(--border-stone)] bg-black">
                  <iframe
                    src={embedVideoUrl}
                    title={studio.featuredVideoTitle || "Featured video"}
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    className="aspect-video w-full border-0"
                  />
                </div>
              ) : (
                <div className="overflow-hidden rounded-xl border border-[var(--border-stone)] bg-black">
                  <video
                    controls
                    playsInline
                    preload="metadata"
                    poster={videoPoster}
                    className="aspect-video w-full object-cover"
                  >
                    <source src={studio.featuredVideoUrl} />
                  </video>
                </div>
              )}
            </article>
          ) : null}

          {hasAudio ? (
            <article
              className={`studio-tile flex flex-col justify-between rounded-2xl p-5 ${
                hasVideo ? "lg:col-span-5" : "lg:col-span-12"
              }`}
            >
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.06em] text-[var(--studio-accent)]">
                  <Music2 size={15} aria-hidden="true" />
                  <span>Featured audio</span>
                </div>
                <h3 className="mt-2 text-base font-bold text-[var(--text-ink)]">
                  {studio.featuredAudioTitle || "Heritage audio recording"}
                </h3>
                {studio.featuredAudioLicense ? (
                  <p className="mt-1 text-xs text-[var(--text-muted)]">
                    License: {studio.featuredAudioLicense}
                  </p>
                ) : null}
              </div>
              <audio
                controls
                preload="none"
                src={studio.featuredAudioUrl}
                className="mt-5 w-full"
              />
            </article>
          ) : null}
        </section>
      ) : null}

      {/* Admin-configured Ad Banners (only rendered if active in Admin) */}
      <AdSlotBanner placement="home_inline" />
      <AdSlotBanner placement="trending_video" />

      {/* 5. Direct Contact */}
      {studio.showContactSection ? (
        <section
          id="contact"
          tabIndex={-1}
          aria-labelledby="home-contact-heading"
          className="studio-tile rounded-2xl p-6 sm:p-8"
        >
          <div className="grid gap-6 md:grid-cols-12 md:items-center">
            <div className="md:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.06em] text-[var(--text-muted)]">
                Direct contact
              </p>
              <h2 id="home-contact-heading" className="gallery-h2 mt-2 text-[var(--text-ink)]">
                Contact
              </h2>
              <p className="mt-2 max-w-[58ch] text-sm leading-relaxed text-[var(--text-muted)]">
                For museum planning, manuscript conservation collaborations, or institutional job listings, write directly to Akhil T J.
              </p>
            </div>

            <div className="flex flex-col gap-3 md:col-span-5 md:items-end">
              <a
                href={`mailto:${VERIFIED_PORTFOLIO.contact.email}`}
                className="heritage-accent-pill inline-flex h-11 w-fit items-center gap-2 rounded-full px-5 text-sm font-semibold no-underline transition hover:opacity-90"
              >
                <Mail size={15} aria-hidden="true" />
                <span>{VERIFIED_PORTFOLIO.contact.email}</span>
              </a>
              <div className="flex flex-wrap items-center gap-4 text-xs text-[var(--text-muted)]">
                <span className="inline-flex items-center gap-1">
                  <MapPin size={12} aria-hidden="true" />
                  <span>{VERIFIED_PORTFOLIO.location}</span>
                </span>
                <a
                  href={VERIFIED_PORTFOLIO.contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--text-ink)] underline"
                >
                  LinkedIn
                </a>
                <a
                  href={VERIFIED_PORTFOLIO.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--text-ink)] underline"
                >
                  Instagram
                </a>
              </div>
            </div>
          </div>
        </section>
      ) : null}
    </main>
  );
}
