import type { Metadata, Viewport } from "next";
import { AuthHashRedirector } from "@/components/auth/AuthHashRedirector";
import { AtmosphereProvider } from "@/components/layout/AtmosphericEffects";
import { FeedbackToastRegion } from "@/components/layout/FeedbackToast";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { TopProgressBar } from "@/components/layout/TopProgressBar";
import { AdSenseScript } from "@/components/monetisation/AdSenseScript";
import { VERIFIED_PORTFOLIO } from "@/data/verified-profile";
import { ROUTES, SITE_URL } from "@/lib/routes";
import { getSiteStudioConfig } from "@/lib/studio/site-studio";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#000000",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: "Akhil T J",
  authors: [{ name: VERIFIED_PORTFOLIO.fullName, url: `${SITE_URL}${ROUTES.portfolio}` }],
  creator: VERIFIED_PORTFOLIO.fullName,
  publisher: VERIFIED_PORTFOLIO.fullName,
  category: "Museology, Cultural Heritage & Jobs",
  keywords: [
    "Akhil T J",
    "Akhil Thattaruparambil Jayan",
    "Museologist Kerala",
    "MA Museology",
    "Heritage Jobs",
    "Museum Vacancies",
    "Conservation Fellowships",
    "Vazhachal Forest Museum",
    "ICOM Member",
    "PAMA Institute",
    "Deccan College",
    "ASSF Manuscript Conservation",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
    other: process.env.NEXT_PUBLIC_BING_VERIFICATION
      ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_VERIFICATION }
      : undefined,
  },
  title: {
    default: "Akhil T J — Museologist, Portfolio & Heritage Jobs",
    template: "%s | Akhil T J",
  },
  description:
    "Portfolio of Akhil Thattaruparambil Jayan (Akhil T J), museologist and heritage professional, alongside curated heritage and museum job listings.",
  icons: {
    icon: [
      { url: "/icon.svg?v=2", type: "image/svg+xml" },
      { url: "/images/akhiltj-mark.png", sizes: "512x512", type: "image/png" },
    ],
    apple: "/apple-icon.png",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: "Akhil Thattaruparambil Jayan",
    title: "Akhil T J — Museologist, Portfolio & Heritage Jobs",
    description:
      "Portfolio of Akhil Thattaruparambil Jayan (Akhil T J), museologist and heritage professional, with museum and conservation job listings.",
    images: [
      {
        url: "/images/heritage-museum-gallery.jpg",
        width: 1200,
        height: 630,
        alt: "Akhil T J — Museology portfolio and heritage job listings",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Akhil T J — Museologist, Portfolio & Heritage Jobs",
    description:
      "Portfolio of Akhil Thattaruparambil Jayan (Akhil T J), museologist and heritage professional, with museum and conservation job listings.",
    images: ["/images/heritage-museum-gallery.jpg"],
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

  const studio = await getSiteStudioConfig();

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
      "@id": `${SITE_URL}${ROUTES.portfolio}#person`,
      name: VERIFIED_PORTFOLIO.fullName,
      alternateName: [VERIFIED_PORTFOLIO.shortName, "Akhil TJ"],
      givenName: "Akhil",
      familyName: "Thattaruparambil Jayan",
      url: `${SITE_URL}${ROUTES.portfolio}`,
      mainEntityOfPage: `${SITE_URL}${ROUTES.portfolio}`,
      image: `${SITE_URL}${VERIFIED_PORTFOLIO.portraitImage}`,
      email: VERIFIED_PORTFOLIO.contact.email,
      jobTitle: "Museologist and heritage professional",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Thrissur",
        addressRegion: "Kerala",
        addressCountry: "IN",
      },
      knowsAbout: [
        "Museology",
        "Museum Planning",
        "Exhibition Curation",
        "Manuscript Conservation",
        "Cultural Heritage",
      ],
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

  const accentInk =
    studio.theme === "editorial_light"
      ? "#ffffff"
      : "#09090b";

  return (
    <html
      lang="en"
      data-studio-theme={studio.theme}
      style={
        {
          "--studio-accent": studio.accentColor,
          "--accent-pill-bg": studio.accentColor,
          "--accent-pill-fg": accentInk,
        } as React.CSSProperties
      }
    >
      <body className="flex min-h-dvh flex-col antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd }}
        />
        <AdSenseScript />
        <AtmosphereProvider defaultPalette="monsoon" defaultEffect="off">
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
