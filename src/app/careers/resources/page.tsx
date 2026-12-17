import type { Metadata } from "next";
import Link from "next/link";
import { BookOpen, ExternalLink, FileText, Globe } from "lucide-react";
import { AdSlotBanner } from "@/components/monetisation/AdSlotBanner";
import { AffiliateResourcesPanel } from "@/components/monetisation/AffiliateResourcesPanel";
import {
  HERITAGE_CAREER_GUIDES,
  OFFICIAL_SECTOR_BODIES,
} from "@/lib/careers/resources-data";
import { ROUTES, SITE_URL } from "@/lib/routes";

export const metadata: Metadata = {
  title: { absolute: "Career resources | Akhil T J" },
  description:
    "Guides for museum and curatorial applications, international conferences and symposia, conservation documentation, fellowships, and scholarships.",
  alternates: {
    canonical: `${SITE_URL}${ROUTES.resources}`,
  },
  openGraph: {
    type: "website",
    url: `${SITE_URL}${ROUTES.resources}`,
    title: "Career resources | Akhil T J",
    description:
      "Guides for museum applications, international conferences and symposia, conservation portfolios, fellowships, and scholarships.",
    images: [
      {
        url: "/images/heritage-museum-gallery.jpg",
        width: 1200,
        height: 630,
        alt: "Career resources and guides on Akhil T J",
      },
    ],
  },
};

export default function ResourcesPage() {
  const resourcesJsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Heritage career resources and application guides",
    url: `${SITE_URL}${ROUTES.resources}`,
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        {
          "@type": "ListItem",
          position: 2,
          name: "Career resources",
          item: `${SITE_URL}${ROUTES.resources}`,
        },
      ],
    },
  }).replace(/</g, "\\u003c");

  return (
    <main className="mx-auto max-w-[1440px] px-4 py-8 text-left sm:px-5 sm:py-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: resourcesJsonLd }}
      />
      <div className="page-title-box grid gap-6 rounded-[18px] border border-black/[0.08] p-6 shadow-xs sm:p-8 lg:grid-cols-12 lg:items-center">
        <div className="max-w-[70ch] lg:col-span-8">
          <h1 className="gallery-display text-[var(--text-ink)]">
            Heritage career resources and application guides
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[var(--text-muted)]">
            Practical guidance informed by museum practice, conservation training, and MA Museology
            research into employability pathways across the heritage sector.
          </p>
        </div>
        <figure className="lg:col-span-4">
          <div className="overflow-hidden rounded-[12px] border border-black/[0.08]">
            <img
              src="/images/heritage-museum-gallery.jpg"
              alt="Exhibition gallery hall with arched passages and illuminated artefact cases"
              width={640}
              height={360}
              fetchPriority="high"
              className="aspect-[16/9] w-full object-cover"
            />
          </div>
          <figcaption className="mt-2 text-xs text-[var(--text-muted)]">
            Museum gallery artwork; credited on Acknowledgements.
          </figcaption>
        </figure>
      </div>

      {/* Editorial Guides */}
      <section className="mt-10">
        <div className="flex items-center gap-2">
          <BookOpen size={20} className="text-[var(--accent-forest)]" aria-hidden="true" />
          <h2 className="editorial-h2 scene-hero-text font-bold">Core application guides</h2>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {HERITAGE_CAREER_GUIDES.map((guide) => (
            <article
              key={guide.id}
              className="rounded-xl border border-[var(--border-stone)] bg-[var(--bg-surface)] p-6"
            >
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-[var(--accent-forest)]">{guide.category}</span>
                <span className="font-mono-meta text-[var(--accent-bronze)]">
                  {guide.readingTime}
                </span>
              </div>
              <h3 className="font-editorial mt-2 text-xl font-bold text-[var(--text-ink)]">
                {guide.title}
              </h3>
              <p className="mt-2 max-w-[70ch] text-sm leading-relaxed text-[var(--text-muted)]">
                {guide.summary}
              </p>
              <ul className="mt-4 list-disc space-y-1.5 pl-5 text-xs leading-relaxed text-[var(--text-ink)]">
                {guide.keyTakeaways.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <AdSlotBanner placement="resources_inline" />

      {/* Tooling CTA */}
      <section className="mt-12 rounded-xl border border-[var(--border-stone)] bg-[var(--bg-stone)] p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div className="max-w-[70ch]">
            <h2 className="font-editorial text-2xl font-bold text-[var(--text-ink)]">
              Use the CV and letter tools
            </h2>
            <p className="mt-2 text-sm text-[var(--text-muted)]">
              Build sector-specific CVs and motivation letters using editable templates with live
              preview and PDF export.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href={ROUTES.cvBuilder}
              className="inline-flex items-center gap-2 rounded-md bg-[var(--accent-forest)] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[var(--accent-forest-hover)]"
            >
              <FileText size={16} aria-hidden="true" />
              <span>CV and letter tools</span>
            </Link>
            <Link
              href={ROUTES.letterBuilder}
              className="inline-flex items-center gap-2 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-semibold text-[var(--text-ink)] hover:border-[var(--accent-forest)]"
            >
              <span>Cover and motivation letter tools</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Official International Sector Bodies */}
      <section className="mt-12">
        <div className="flex items-center gap-2">
          <Globe size={20} className="text-[var(--accent-forest)]" aria-hidden="true" />
          <h2 className="editorial-h2 scene-hero-text font-bold">
            International heritage reference bodies
          </h2>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {OFFICIAL_SECTOR_BODIES.map((org) => (
            <a
              key={org.url}
              href={org.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-lg border border-[var(--border-stone)] bg-[var(--bg-surface)] p-5 transition hover:border-[var(--accent-forest)]"
            >
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-editorial text-lg font-bold text-[var(--text-ink)] group-hover:text-[var(--accent-forest)]">
                  {org.name}
                </h3>
                <ExternalLink
                  size={15}
                  className="mt-1 shrink-0 text-[var(--accent-bronze)]"
                  aria-hidden="true"
                />
              </div>
              <p className="mt-1 text-xs font-semibold text-[var(--accent-forest)]">{org.scope}</p>
              <p className="mt-2 text-xs text-[var(--text-muted)]">{org.note}</p>
            </a>
          ))}
        </div>
      </section>

      <AffiliateResourcesPanel />
    </main>
  );
}
