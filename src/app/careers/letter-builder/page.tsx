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
    <main className="mx-auto max-w-7xl px-5 py-10 sm:px-10 sm:py-14">
      <div className="no-print mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border-stone)] pb-6">
        <div>
          <h1 className="gallery-display text-[var(--text-ink)]">
            Application Letter &amp; Statement Builder
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[var(--text-muted)]">
            Craft formal cover letters, scholarship or FSJ/BFD motivation letters, Statements of
            Purpose, and direct emails with real-time word count and PDF export.
          </p>
        </div>
        <Link
          href={ROUTES.cvBuilder}
          className="border border-[var(--border-strong)] bg-transparent px-4 py-2 text-xs font-medium text-[var(--text-ink)] hover:border-[var(--text-ink)]"
        >
          Switch to CV Builder →
        </Link>
      </div>

      <LetterBuilderClient />
    </main>
  );
}
