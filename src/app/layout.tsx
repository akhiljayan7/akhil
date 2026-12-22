import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { PROFILE } from "@/data/profile";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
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
    "Portfolio of Akhil Thattaruparambil Jayan (Akhil T J), museologist and heritage researcher in Kerala, India, alongside curated official heritage career portals.",
  alternates: {
    canonical: SITE_URL,
  },
  icons: {
    icon: [{ url: "/icon.svg?v=2", type: "image/svg+xml" }],
    apple: "/apple-icon.png",
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: PROFILE.shortName,
    title: `${PROFILE.shortName} | ${PROFILE.headline}`,
    description:
      "Museology portfolio, art conservation and archaeological research dossier, and official heritage career portals.",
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
    card: "summary",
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
        name: PROFILE.shortName,
        description:
          "Portfolio of Akhil Thattaruparambil Jayan (Akhil T J) and directory of official heritage career portals.",
      },
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: PROFILE.fullName,
        alternateName: PROFILE.shortName,
        jobTitle: PROFILE.headline,
        url: SITE_URL,
        email: `mailto:${PROFILE.email}`,
        image: `${SITE_URL}${PROFILE.portraitImage}`,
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
        sameAs: [PROFILE.linkedinUrl, PROFILE.instagramUrl],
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
