import type { Metadata } from "next";
import Link from "next/link";
import { LetterBuilderClient } from "@/components/builders/LetterBuilderClient";
import { ROUTES, SITE_URL } from "@/lib/routes";

export const metadata: Metadata = {
  title: { absolute: "Cover and motivation letter tools | Akhil T J" },
  description:
    "Draft cover letters, museum motivation letters, fellowship statements of purpose, and application emails with live preview and PDF export.",
  alternates: {
    canonical: `${SITE_URL}${ROUTES.letterBuilder}`,
  },
  openGraph: {
    type: "website",
    url: `${SITE_URL}${ROUTES.letterBuilder}`,
    title: "Cover & Motivation Letter Builder | Akhil T J",
    description:
      "Free templates for museum cover letters, motivation letters, fellowship statements of purpose, and application emails.",
    images: [
      {
        url: "/images/heritage-museum-gallery.jpg",
        width: 1200,
        height: 630,
        alt: "Cover and motivation letter builder on Akhil T J",
      },
    ],
  },
};

export default function LetterBuilderPage() {
  const webAppJsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Heritage Cover Letter & Statement of Purpose Builder",
    url: `${SITE_URL}${ROUTES.letterBuilder}`,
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
          <h1 className="studio-statement text-black">Cover and motivation letter tools</h1>
          <p className="mt-3 text-base leading-relaxed text-[#334155]">
            Cover letters, volunteer motivation letters (FSJ and BFD), statements of purpose and application emails.
          </p>
        </div>
        <Link
          href={ROUTES.cvBuilder}
          className="colourful-card rounded-[10px] px-4 py-2.5 text-xs font-semibold text-black no-underline transition hover:border-black"
        >
          Open CV and letter tools
        </Link>
      </div>

      <LetterBuilderClient />
    </main>
  );
}
