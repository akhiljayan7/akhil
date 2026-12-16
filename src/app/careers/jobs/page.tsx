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
  title: "Notifications & Vacancy Directory — Heritage Careers",
  description:
    "Chronological heritage job notifications and multi-facet search across verified museum, conservation, archaeology, archive, fellowship, and FSJ/BFD calls.",
};

interface JobsPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default async function JobsDirectoryPage({ searchParams }: JobsPageProps) {
  const rawParams = await searchParams;
  const normalized = normalizeVacancySearchParams(rawParams);
  const initialResult = await searchVacancies(normalized);

  return (
    <main className="brochure-sheet px-4 py-6 sm:px-7 sm:py-8">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border-stone)] pb-5">
        <div>
          <p className="font-mono-meta text-xs font-semibold tracking-wider text-[var(--accent-bronze)] uppercase">
            akhiltj.in/careers/jobs · Notice Board
          </p>
          <h1 className="font-editorial mt-1.5 text-2xl font-bold text-[var(--text-ink)] sm:text-3xl">
            Job &amp; Heritage Notifications
          </h1>
          <p className="mt-1.5 max-w-2xl text-xs leading-relaxed text-[var(--text-muted)] sm:text-sm">
            Scannable official vacancies, fellowships, internships, and institutional announcements.
            Switch between classic Notice List and Detailed Cards anytime.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <Link
            href={ROUTES.careersAccount}
            className="rounded border border-[var(--border-strong)] bg-[var(--bg-stone)] px-3.5 py-2 text-xs font-semibold text-[var(--text-ink)] hover:border-[var(--accent-forest)]"
          >
            Saved Jobs &amp; Alerts
          </Link>
          <Link
            href={ROUTES.employers}
            className="rounded bg-[var(--accent-forest)] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[var(--accent-forest-hover)]"
          >
            Submit Notice
          </Link>
        </div>
      </div>

      <AdSlotBanner placement="careers_top_banner" />
      <JobsDirectoryClient initialResult={initialResult} initialQuery={normalized} />
    </main>
  );
}
