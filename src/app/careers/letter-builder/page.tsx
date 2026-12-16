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
    <main className="brochure-sheet px-4 py-6 sm:px-7 sm:py-8">
      <div className="no-print mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border-stone)] pb-6">
        <div>
          <p className="font-mono-meta text-xs font-semibold tracking-widest text-[var(--accent-bronze)] uppercase">
            akhiltj.in/careers/letter-builder
          </p>
          <h1 className="editorial-h1 mt-2 font-bold text-[var(--text-ink)]">
            Application Letter &amp; Statement Builder
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[var(--text-muted)]">
            Craft formal cover letters, scholarship or FSJ/BFD motivation letters, Statements of
            Purpose, and direct emails with real-time word count and PDF export.
          </p>
        </div>
        <Link
          href={ROUTES.cvBuilder}
          className="rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-semibold text-[var(--text-ink)] hover:border-[var(--accent-forest)]"
        >
          Switch to CV Builder →
        </Link>
      </div>

      <LetterBuilderClient />
    </main>
  );
}
