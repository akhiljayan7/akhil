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
    <main className="mx-auto max-w-7xl px-5 py-10 sm:px-10 sm:py-14">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-6 border-b border-[var(--border-stone)] pb-6">
        <div className="max-w-2xl">
          <h1 className="gallery-display text-[var(--text-ink)]">
            Job &amp; Heritage <em className="text-[var(--accent-bronze)]">Notifications</em>
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
            Curated official vacancies, conservation fellowships, internships, and institutional
            calls across the cultural sector.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            href={ROUTES.careersAccount}
            className="border border-[var(--border-strong)] bg-transparent px-4 py-2.5 text-xs font-medium text-[var(--text-ink)] transition hover:border-[var(--text-ink)]"
          >
            Saved Jobs &amp; Alerts
          </Link>
          <Link
            href={ROUTES.employers}
            className="bg-[var(--text-ink)] px-5 py-2.5 text-xs font-medium text-[#fcfbf8] transition hover:bg-[var(--accent-forest)]"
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
