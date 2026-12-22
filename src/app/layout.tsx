import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { PROFILE } from "@/data/profile";
import "./globals.css";

const plusJakartaSans = localFont({
  src: "./fonts/plus-jakarta-sans.woff2",
  weight: "200 800",
  variable: "--font-jakarta",
  display: "swap",
});

const spaceGrotesk = localFont({
  src: "./fonts/space-grotesk.woff2",
  weight: "300 700",
  variable: "--font-space",
  display: "swap",
});

const jetbrainsMono = localFont({
  src: "./fonts/jetbrains-mono.woff2",
  weight: "100 800",
  variable: "--font-jbmono",
  display: "swap",
});

const SITE_URL = "https://akhiltj.in";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#09090b",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${PROFILE.shortName} | ${PROFILE.headline}`,
    template: `%s | ${PROFILE.shortName}`,
  },
  description:
    "AKHIL T J (Akhil Thattaruparambil Jayan), museologist and heritage researcher in Kerala. View museology portfolio, conservation work, and heritage job portals.",
  keywords: [
    "AKHIL T J",
    "Akhil T J",
    "Akhil Thattaruparambil Jayan",
    "Museologist India",
    "Museologist Kerala",
    "MA Museology",
    "ICOM Member",
    "Vazhachal Forest Museum",
    "Art Conservation Kerala",
    "PAMA Institute Pattanam",
    "Acharya Shanti Sagar Foundation",
    "Deccan College Archaeology Museum",
    "Heritage Jobs India",
    "Museum Careers International",
    "Conservation Fellowships",
    "Green Archaeology Kerala",
  ],
  authors: [{ name: PROFILE.fullName, url: SITE_URL }],
  creator: PROFILE.fullName,
  publisher: PROFILE.fullName,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  alternates: {
    canonical: SITE_URL,
  },
  icons: {
    icon: [{ url: "/icon.svg?v=4", type: "image/svg+xml" }],
    apple: "/apple-icon.png",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: PROFILE.shortName,
    title: `${PROFILE.shortName} | ${PROFILE.headline}`,
    description:
      "Museology portfolio, art conservation and archaeological research of AKHIL T J, plus curated international and Indian heritage career portals.",
    images: [
      {
        url: PROFILE.portraitImage,
        width: 800,
        height: 800,
        alt: `${PROFILE.fullName} portrait`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.shortName} | ${PROFILE.headline}`,
    description:
      "Museology portfolio, art conservation and archaeological research dossier, and official heritage career portals.",
    images: [PROFILE.portraitImage],
  },
};

function formatBuildDate(): string {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date());
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const lastUpdatedLabel = formatBuildDate();

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: `${PROFILE.shortName} — ${PROFILE.headline}`,
        alternateName: ["www.akhiltj.in", "Akhil Thattaruparambil Jayan"],
        inLanguage: "en",
        description:
          "Portfolio of Akhil Thattaruparambil Jayan (AKHIL T J) and curated directory of official heritage career portals.",
      },
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: PROFILE.fullName,
        alternateName: PROFILE.shortName,
        jobTitle: PROFILE.headline,
        description: PROFILE.summary,
        url: SITE_URL,
        email: `mailto:${PROFILE.email}`,
        image: `${SITE_URL}${PROFILE.portraitImage}`,
        homeLocation: {
          "@type": "Place",
          name: PROFILE.location,
        },
        address: {
          "@type": "PostalAddress",
          addressLocality: "Thrissur",
          addressRegion: "Kerala",
          addressCountry: "IN",
        },
        alumniOf: [
          {
            "@type": "CollegeOrUniversity",
            name: "Sree Sankaracharya University of Sanskrit",
          },
          {
            "@type": "CollegeOrUniversity",
            name: "Mahatma Gandhi University",
          },
        ],
        memberOf: {
          "@type": "Organization",
          name: "International Council of Museums (ICOM)",
        },
        knowsAbout: [
          "Museology",
          "Museum Curation",
          "Art Conservation",
          "Preventive Conservation",
          "Green Archaeology",
          "Collections Documentation",
          "Cultural Heritage",
        ],
        sameAs: [PROFILE.linkedinUrl, PROFILE.instagramUrl, "https://www.akhiltj.in"],
      },
    ],
  };

  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body className="flex min-h-dvh flex-col bg-[#09090b] font-sans text-[#fafafa] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
        <a className="skip-link" href="#main-content">
          Skip to main content
        </a>
        <SiteHeader />
        <div id="main-content" className="flex-1">
          {children}
        </div>
        <SiteFooter lastUpdatedLabel={lastUpdatedLabel} />
      </body>
    </html>
  );
}
