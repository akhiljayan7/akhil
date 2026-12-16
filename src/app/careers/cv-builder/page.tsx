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
    <main className="mx-auto max-w-[1440px] px-5 py-12 sm:py-16">
      <div className="no-print mb-10 flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-3xl">
          <h1 className="studio-statement scene-hero-text">
            Museum &amp; heritage CV builder.{" "}
            <span className="scene-hero-sub">
              Academic, Museum, Conservation &amp; European formats with instant PDF export.
            </span>
          </h1>
        </div>
        <Link
          href={ROUTES.letterBuilder}
          className="colourful-card rounded-[10px] px-4 py-2.5 text-xs font-semibold text-black no-underline transition hover:border-black"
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
