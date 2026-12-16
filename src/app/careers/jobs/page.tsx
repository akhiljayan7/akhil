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
    <main className="mx-auto max-w-[1440px] bg-white px-5 py-12 text-black sm:py-16">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-3xl">
          <h1 className="studio-statement text-black">
            Job notifications.{" "}
            <span className="text-[#6e6e6e]">
              Verified museum vacancies, conservation fellowships &amp; institutional calls.
            </span>
          </h1>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            href={ROUTES.careersAccount}
            className="rounded-[10px] border border-black/15 bg-white px-4 py-2.5 text-xs font-medium text-black transition hover:border-black"
          >
            Saved Jobs &amp; Alerts
          </Link>
          <Link
            href={ROUTES.employers}
            className="rounded-[10px] bg-black px-5 py-2.5 text-xs font-medium text-white transition hover:bg-black/80"
          >
            Submit Notice
          </Link>
        </div>
      </div>

      <div className="mb-8">
        <AdSlotBanner
          placement="careers_top_banner"
          showPreviewPlaceholder
          mediaKind="photo"
          placeholderTitle="Featured photo ad / partner placement"
          placeholderHint="Optional top-of-feed sponsor photo, recruitment banner, or Google AdSense slot."
        />
      </div>
      <JobsDirectoryClient initialResult={initialResult} initialQuery={normalized} />
      <div className="mt-10">
        <AdSlotBanner
          placement="jobs_in_feed"
          showPreviewPlaceholder
          mediaKind="video"
          placeholderTitle="In-feed video ad & trending heritage news space"
          placeholderHint="Dedicated 16:9 slot below the job list for partner videos, reels, or AdSense."
        />
      </div>
    </main>
  );
}
