import type { Metadata } from "next";
import Link from "next/link";
import { CvBuilderClient } from "@/components/builders/CvBuilderClient";
import { CvReviewAndPremiumPanel } from "@/components/builders/CvReviewAndPremiumPanel";
import { AdSlotBanner } from "@/components/monetisation/AdSlotBanner";
import { getMonetisationControls } from "@/lib/monetisation/repository";
import { ROUTES, SITE_URL } from "@/lib/routes";

export const metadata: Metadata = {
  title: { absolute: "CV and letter tools | Akhil T J" },
  description:
    "Create academic, museum, conservation, and European-style heritage CVs with live preview, copy, and PDF export.",
  alternates: {
    canonical: `${SITE_URL}${ROUTES.cvBuilder}`,
  },
  openGraph: {
    type: "website",
    url: `${SITE_URL}${ROUTES.cvBuilder}`,
    title: "Free Heritage & Museum CV Builder | Akhil T J",
    description:
      "Academic, museum, conservation, and European-style CV templates with instant browser PDF export.",
    images: [
      {
        url: "/images/heritage-museum-gallery.jpg",
        width: 1200,
        height: 630,
        alt: "Free heritage and museum CV builder on Akhil T J",
      },
    ],
  },
};

export default async function CvBuilderPage() {
  const controls = await getMonetisationControls();
  const webAppJsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Heritage & Museum CV Builder",
    url: `${SITE_URL}${ROUTES.cvBuilder}`,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Any",
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  }).replace(/</g, "\\u003c");

  return (
    <main className="mx-auto max-w-[1440px] px-4 py-8 text-left sm:px-5 sm:py-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: webAppJsonLd }}
      />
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
