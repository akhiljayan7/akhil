import type { Metadata } from "next";
import { AuthHashRedirector } from "@/components/auth/AuthHashRedirector";
import { AtmosphereProvider } from "@/components/layout/AtmosphericEffects";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { AdSenseScript } from "@/components/monetisation/AdSenseScript";
import { getAtmosphereDefaults } from "@/lib/monetisation/repository";
import { SITE_URL } from "@/lib/routes";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Akhil TJ — Museologist & International Heritage Careers | akhiltj.in",
    template: "%s | akhiltj.in",
  },
  description:
    "Official digital platform of Akhil Thattaruparambil Jayan — personal museology, conservation, and exhibition portfolio alongside an international heritage and museum careers directory.",
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/images/akhiltj-logo.png", sizes: "512x512", type: "image/png" },
    ],
    apple: "/apple-icon.png",
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Akhil TJ Digital Platform",
    title: "Akhil TJ — Museologist & International Heritage Careers",
    description:
      "Personal museology portfolio and international recruitment platform for museums, archaeology, conservation, archives, and cultural heritage.",
    images: [
      {
        url: "/images/akhiltj-logo.png",
        width: 512,
        height: 512,
        alt: "akhiltj.in — Akhil TJ Museum & Heritage Careers Emblem",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "Akhil TJ — Museologist & International Heritage Careers",
    description:
      "Official museology portfolio and international museum & heritage careers platform on akhiltj.in.",
    images: ["/images/akhiltj-logo.png"],
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const atmosphere = await getAtmosphereDefaults();

  return (
    <html lang="en" data-scene-palette={atmosphere.defaultPalette}>
      <body className="flex min-h-dvh flex-col antialiased">
        <AdSenseScript />
        <AtmosphereProvider
          defaultPalette={atmosphere.defaultPalette}
          defaultEffect={atmosphere.defaultEffect}
        >
          <AuthHashRedirector />
          <a className="skip-link" href="#main-content">
            Skip to main content
          </a>
          <SiteHeader />
          <div id="main-content" className="relative z-10 flex-1">
            {children}
          </div>
          <SiteFooter />
        </AtmosphereProvider>
      </body>
    </html>
  );
}
