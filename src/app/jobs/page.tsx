import type { Metadata } from "next";
import { JobsDirectoryClient } from "@/components/JobsDirectoryClient";
import { HERITAGE_JOB_BOARDS } from "@/data/job-boards";
import { getPublishedVacancies } from "@/lib/careers/vacancies-repository";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Heritage Jobs & Official Career Portals",
  description:
    "Official museum jobs, art conservation internships, archaeology notices, and UNESCO/ICOM/ICCROM heritage career portals worldwide and in India.",
  keywords: [
    "Heritage Jobs India",
    "Museum Jobs",
    "Art Conservation Jobs",
    "Archaeology Careers India",
    "ICOM Museum Jobs",
    "ICCROM Fellowships",
    "ASI Vacancies India",
    "INTACH Conservation Careers",
    "Archive & Library Heritage Jobs",
  ],
  alternates: {
    canonical: "https://akhiltj.in/jobs",
  },
  openGraph: {
    type: "website",
    url: "https://akhiltj.in/jobs",
    title: "Heritage Jobs & Official Career Portals | AKHIL T J",
    description:
      "Curated directory of official institutional job portals across museums, conservation, archaeology, and heritage archives.",
  },
};

export default async function JobsPage() {
  const vacancies = await getPublishedVacancies();

  const collectionSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: "Heritage Jobs & Official Career Portals",
        url: "https://akhiltj.in/jobs",
        description:
          "Curated directory of verified official job portals across museums, conservation, archaeology and archives.",
        hasPart: HERITAGE_JOB_BOARDS.map((board) => ({
          "@type": "WebSite",
          name: board.name,
          url: board.url,
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://akhiltj.in" },
          { "@type": "ListItem", position: 2, name: "Heritage Jobs", item: "https://akhiltj.in/jobs" },
        ],
      },
    ],
  };

  return (
    <main className="mx-auto max-w-6xl px-4 pb-16 pt-10 sm:px-6 sm:pt-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(collectionSchema).replace(/</g, "\\u003c"),
        }}
      />

      <header className="mb-8 max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-wider text-[#facc15] sm:text-xs">
          Sector directory
        </p>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight text-white">
          Heritage jobs
        </h1>
        <p className="mt-3 text-lg leading-relaxed text-[#a1a1aa] sm:text-base">
          Direct links to official institutional job portals, fellowships and conservation notices across museums, art conservation, archaeology and archives — maintained without fabricated vacancies.
        </p>
      </header>

      <JobsDirectoryClient boards={HERITAGE_JOB_BOARDS} vacancies={vacancies} />
    </main>
  );
}
