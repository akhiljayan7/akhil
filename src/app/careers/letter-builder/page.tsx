import type { Metadata } from "next";
import Link from "next/link";
import { LetterBuilderClient } from "@/components/builders/LetterBuilderClient";
import { ROUTES } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Application Letter Builder — Cover, Motivation, SoP & Email",
  description:
    "Draft Cover Letters, FSJ/BFD Motivation Letters, Academic Statements of Purpose, and Direct Application Emails with live preview and PDF export.",
};

export default function LetterBuilderPage() {
  return (
    <main className="mx-auto max-w-[1440px] bg-white px-5 py-12 text-black sm:py-16">
      <div className="no-print mb-10 flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-3xl">
          <h1 className="studio-statement text-black">
            Application letter builder.{" "}
            <span className="text-[#6e6e6e]">
              Cover letters, FSJ/BFD motivation letters, Statements of Purpose &amp; emails.
            </span>
          </h1>
        </div>
        <Link
          href={ROUTES.cvBuilder}
          className="rounded-[10px] border border-black/15 bg-white px-4 py-2.5 text-xs font-medium text-black no-underline transition hover:border-black"
        >
          Switch to CV Builder →
        </Link>
      </div>

      <LetterBuilderClient />
    </main>
  );
}
