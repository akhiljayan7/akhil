import type { Metadata } from "next";
import Link from "next/link";
import { CvBuilderClient } from "@/components/builders/CvBuilderClient";
import { CvReviewAndPremiumPanel } from "@/components/builders/CvReviewAndPremiumPanel";
import { AdSlotBanner } from "@/components/monetisation/AdSlotBanner";
import { getMonetisationControls } from "@/lib/monetisation/repository";
import { ROUTES } from "@/lib/routes";

export const metadata: Metadata = {
  title: "CV Builder — Academic, Museum, Conservation & European CVs",
  description:
    "Create tailored Academic, Museum Professional, Conservation, and European-style heritage CVs with live preview, copy, and PDF export.",
};

export default async function CvBuilderPage() {
  const controls = await getMonetisationControls();

  return (
    <main className="mx-auto max-w-7xl px-5 py-10 sm:px-10 sm:py-14">
      <div className="no-print mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border-stone)] pb-6">
        <div>
          <h1 className="gallery-display text-[var(--text-ink)]">
            Museum &amp; Heritage CV Builder
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[var(--text-muted)]">
            Choose an international format, customize sections with live preview, copy plain text,
            or export cleanly to PDF.
          </p>
        </div>
        <Link
          href={ROUTES.letterBuilder}
          className="border border-[var(--border-strong)] bg-transparent px-4 py-2 text-xs font-medium text-[var(--text-ink)] hover:border-[var(--text-ink)]"
        >
          Switch to Letter Builder →
        </Link>
      </div>

      <CvBuilderClient />
      <CvReviewAndPremiumPanel paidReviewEnabled={controls.paidCvReviewEnabled} />
      <AdSlotBanner placement="builder_footer" />
    </main>
  );
}
