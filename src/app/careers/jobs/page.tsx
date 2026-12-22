import type { Metadata } from "next";
import Link from "next/link";
import { JobsDirectoryClient } from "@/components/careers/JobsDirectoryClient";
import { AdSlotBanner } from "@/components/monetisation/AdSlotBanner";
import {
  normalizeVacancySearchParams,
  searchVacancies,
} from "@/lib/careers/vacancies-repository";
import { ROUTES, SITE_URL } from "@/lib/routes";

export const metadata: Metadata = {
  title: { absolute: "Heritage jobs | Akhil T J" },
  description:
    "Search international museum, conservation, archaeology, archive, library, fellowship, scholarship, and volunteering opportunities on Akhil T J.",
  alternates: {
    canonical: `${SITE_URL}${ROUTES.jobs}`,
  },
  openGraph: {
    type: "website",
    url: `${SITE_URL}${ROUTES.jobs}`,
    title: "Heritage jobs | Akhil T J",
    description:
      "Search international museum, conservation, archaeology, archive, library, fellowship, and scholarship listings.",
    images: [
      {
        url: "/images/heritage-museum-gallery.jpg",
        width: 1200,
        height: 630,
        alt: "Heritage jobs directory on Akhil T J",
      },
    ],
  },
};

interface JobsPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default async function JobsDirectoryPage({ searchParams }: JobsPageProps) {
  const rawParams = await searchParams;
  const normalized = normalizeVacancySearchParams(rawParams);
  const initialResult = await searchVacancies(normalized);

  const collectionJsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Heritage jobs",
    url: `${SITE_URL}${ROUTES.jobs}`,
    description:
      "Directory of international museum, conservation, archaeology, archive, library, and fellowship listings.",
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Heritage jobs", item: `${SITE_URL}${ROUTES.jobs}` },
      ],
    },
  }).replace(/</g, "\\u003c");

  return (
    <main className="mx-auto max-w-[1440px] px-4 py-8 sm:px-5 sm:py-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: collectionJsonLd }}
      />
      <div className="page-title-box mb-10 flex flex-wrap items-end justify-between gap-6 rounded-[18px] border border-[var(--border-stone)] p-6 shadow-xs sm:p-8">
        <div className="max-w-3xl text-left">
          <h1 className="studio-statement text-[var(--text-ink)]">Heritage jobs</h1>
          <p className="mt-3 max-w-[70ch] text-base leading-relaxed text-[var(--text-muted)]">
            Museum, conservation, archaeology, archive and fellowship listings.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            href={ROUTES.careersAccount}
            className="colourful-card rounded-[10px] px-4 py-2.5 text-xs font-semibold text-[var(--text-ink)] no-underline transition hover:border-[var(--border-strong)]"
          >
            Saved jobs and alerts
          </Link>
          <Link
            href={ROUTES.employers}
            className="heritage-accent-pill rounded-[10px] px-5 py-2.5 text-xs font-semibold no-underline transition hover:opacity-90"
          >
            Submit a job
          </Link>
        </div>
      </div>

      <AdSlotBanner placement="careers_top_banner" />
      <JobsDirectoryClient initialResult={initialResult} initialQuery={normalized} />
      <AdSlotBanner placement="jobs_in_feed" />
    </main>
  );
}
