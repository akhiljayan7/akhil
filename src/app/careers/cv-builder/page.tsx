import type { Metadata } from "next";
import Link from "next/link";
import { CvBuilderClient } from "@/components/builders/CvBuilderClient";
import { CvReviewAndPremiumPanel } from "@/components/builders/CvReviewAndPremiumPanel";
import { AdSlotBanner } from "@/components/monetisation/AdSlotBanner";
import { getMonetisationControls } from "@/lib/monetisation/repository";
import { ROUTES } from "@/lib/routes";

export const metadata: Metadata = {
  title: { absolute: "CV and letter tools | Akhil T J" },
  description:
    "Create academic, museum, conservation, and European-style heritage CVs with live preview, copy, and PDF export.",
};

export default async function CvBuilderPage() {
  const controls = await getMonetisationControls();

  return (
    <main className="mx-auto max-w-[1440px] px-5 py-12 text-left sm:py-16">
      <div className="no-print page-title-box mb-10 flex flex-wrap items-end justify-between gap-6 rounded-[18px] border border-black/[0.08] p-6 shadow-xs sm:p-8">
        <div className="max-w-[70ch]">
          <h1 className="studio-statement text-black">CV and letter tools</h1>
          <p className="mt-3 text-base leading-relaxed text-[#334155]">
            Academic, museum, conservation and European CV formats with instant PDF export.
          </p>
        </div>
        <Link
          href={ROUTES.letterBuilder}
          className="colourful-card rounded-[10px] px-4 py-2.5 text-xs font-semibold text-black no-underline transition hover:border-black"
        >
          Open cover and motivation letter tools
        </Link>
      </div>

      <CvBuilderClient />
      <CvReviewAndPremiumPanel paidReviewEnabled={controls.paidCvReviewEnabled} />
      <AdSlotBanner placement="builder_footer" />
    </main>
  );
}
