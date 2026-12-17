import type { Metadata } from "next";
import { AuthHashRedirector } from "@/components/auth/AuthHashRedirector";
import { AtmosphereProvider } from "@/components/layout/AtmosphericEffects";
import { FeedbackToastRegion } from "@/components/layout/FeedbackToast";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { TopProgressBar } from "@/components/layout/TopProgressBar";
import { AdSenseScript } from "@/components/monetisation/AdSenseScript";
import { VERIFIED_PORTFOLIO } from "@/data/verified-profile";
import { getAtmosphereDefaults } from "@/lib/monetisation/repository";
import { ROUTES, SITE_URL } from "@/lib/routes";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: "./",
  },
  title: {
    default: "Akhil T J — Museologist and heritage professional",
    template: "%s | Akhil T J",
  },
  description:
    "Portfolio of Akhil T J, museologist and heritage professional, with heritage job listings and free CV and cover-letter tools.",
  icons: {
    icon: [
      { url: "/icon.svg?v=2", type: "image/svg+xml" },
      { url: "/images/akhiltj-mark.png", sizes: "512x512", type: "image/png" },
    ],
    apple: "/apple-icon.png",
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Akhil Thattaruparambil Jayan",
    title: "Akhil T J — Museologist and heritage professional",
    description:
      "Portfolio of Akhil Thattaruparambil Jayan (Akhil T J), with heritage job listings and free CV and cover-letter tools.",
    images: [
      {
        url: "/images/akhiltj-mark.png",
        width: 512,
        height: 512,
        alt: "Akhil T J emblem",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "Akhil T J — Museologist and heritage professional",
    description:
      "Portfolio of Akhil Thattaruparambil Jayan (Akhil T J), with heritage job listings and free CV and cover-letter tools.",
    images: ["/images/akhiltj-mark.png"],
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const lastUpdatedLabel = new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date());

  const atmosphere = await getAtmosphereDefaults();
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: "Akhil T J",
      alternateName: "Akhil Thattaruparambil Jayan",
      url: SITE_URL,
      potentialAction: {
        "@type": "SearchAction",
        target: `${SITE_URL}${ROUTES.jobs}?q={search_term_string}`,
        "query-input": "required name=search_term_string",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "Person",
      name: VERIFIED_PORTFOLIO.fullName,
      alternateName: VERIFIED_PORTFOLIO.shortName,
      url: `${SITE_URL}${ROUTES.portfolio}`,
      image: `${SITE_URL}${VERIFIED_PORTFOLIO.portraitImage}`,
      jobTitle: "Museologist and heritage professional",
      alumniOf: VERIFIED_PORTFOLIO.education.map((edu) => ({
        "@type": "CollegeOrUniversity",
        name: edu.institution,
      })),
      memberOf: {
        "@type": "Organization",
        name: "International Council of Museums (ICOM)",
      },
      sameAs: [VERIFIED_PORTFOLIO.contact.linkedinUrl, VERIFIED_PORTFOLIO.contact.instagramUrl],
    },
  ];
  const jsonLd = JSON.stringify(structuredData).replace(/</g, "\\u003c");

  return (
    <html lang="en" data-scene-palette={atmosphere.defaultPalette}>
      <body className="flex min-h-dvh flex-col antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd }}
        />
        <AdSenseScript />
        <AtmosphereProvider
          defaultPalette={atmosphere.defaultPalette}
          defaultEffect={atmosphere.defaultEffect}
        >
          <TopProgressBar />
          <FeedbackToastRegion />
          <AuthHashRedirector />
          <a className="skip-link" href="#main-content">
            Skip to main content
          </a>
          <SiteHeader />
          <div id="main-content" className="relative z-10 flex-1">
            {children}
          </div>
          <SiteFooter lastUpdatedLabel={lastUpdatedLabel} />
        </AtmosphereProvider>
      </body>
    </html>
  );
}
