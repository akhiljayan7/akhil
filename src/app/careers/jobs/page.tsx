import type { Metadata } from "next";
import Link from "next/link";
import { JobsDirectoryClient } from "@/components/careers/JobsDirectoryClient";
import { AdSlotBanner } from "@/components/monetisation/AdSlotBanner";
import {
  normalizeVacancySearchParams,
  searchVacancies,
} from "@/lib/careers/vacancies-repository";
import { ROUTES } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Vacancy Directory — Heritage & Museum Careers",
  description:
    "Search verified museum, archaeology, conservation, archive, library, creative heritage, FSJ, BFD, fellowship, and scholarship listings.",
};

interface JobsPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default async function JobsDirectoryPage({ searchParams }: JobsPageProps) {
  const rawParams = await searchParams;
  const normalized = normalizeVacancySearchParams(rawParams);
  const initialResult = await searchVacancies(normalized);

  return (
    <main className="mx-auto max-w-7xl px-4 py-12 sm:px-8">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border-stone)] pb-6">
        <div>
          <p className="font-mono-meta text-xs font-semibold tracking-widest text-[var(--accent-bronze)] uppercase">
            akhiltj.in/careers/jobs
          </p>
          <h1 className="editorial-h1 mt-2 font-bold text-[var(--text-ink)]">
            International Heritage Vacancy Directory
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[var(--text-muted)]">
            Full-text and multi-facet search across verified cultural heritage opportunities,
            deadlines, and official institutional applications.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            href={ROUTES.careersAccount}
            className="rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-semibold text-[var(--text-ink)] hover:border-[var(--accent-forest)]"
          >
            Saved Jobs &amp; Alerts
          </Link>
          <Link
            href={ROUTES.employers}
            className="rounded-md bg-[var(--accent-forest)] px-4 py-2 text-xs font-semibold text-white hover:bg-[var(--accent-forest-hover)]"
          >
            Submit Listing
          </Link>
        </div>
      </div>

      <AdSlotBanner placement="careers_top_banner" />
      <JobsDirectoryClient initialResult={initialResult} initialQuery={normalized} />
    </main>
  );
}
