"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUp, Mail, Phone } from "lucide-react";
import { VERIFIED_PORTFOLIO } from "@/data/verified-profile";
import { PUBLIC_FEATURE_FLAGS } from "@/lib/feature-flags";
import { ROUTES } from "@/lib/routes";
import { HeritageAudioPlayer } from "./HeritageAudioPlayer";

const FOOTER_COLUMNS = [
  {
    title: "Portfolio",
    links: [
      { href: ROUTES.portfolio, label: "Portfolio" },
      { href: `${ROUTES.portfolio}#vazhachal`, label: "Vazhachal Forest Museum" },
      { href: `${ROUTES.portfolio}#assf-manuscripts`, label: "Manuscript conservation" },
      { href: `${ROUTES.portfolio}#exhibitions`, label: "Exhibitions" },
    ],
  },
  {
    title: "Careers",
    links: [
      { href: ROUTES.jobs, label: "Jobs" },
      { href: ROUTES.resources, label: "Career resources" },
      { href: ROUTES.employers, label: "Submit a job" },
      { href: ROUTES.careersAccount, label: "Job alerts" },
    ],
  },
  {
    title: "CV and letter tools",
    links: [
      { href: ROUTES.cvBuilder, label: "CV and letter tools" },
      { href: ROUTES.letterBuilder, label: "Cover and motivation letters" },
      ...(PUBLIC_FEATURE_FLAGS.showAcknowledgementsNavLink
        ? [{ href: ROUTES.acknowledgements, label: "Acknowledgements" }]
        : []),
    ],
  },
  {
    title: "Information and portals",
    links: [
      { href: ROUTES.privacy, label: "Privacy" },
      { href: ROUTES.terms, label: "Terms" },
      { href: ROUTES.disclosures, label: "Disclosures" },
      { href: "/#contact", label: "Contact" },
      ...(PUBLIC_FEATURE_FLAGS.showAdminFooterLink
        ? [{ href: ROUTES.adminLogin, label: "Admin sign in" }]
        : []),
    ],
  },
];

export function SiteFooter({ lastUpdatedLabel = "16 December 2026" }: { lastUpdatedLabel?: string }) {
  const pathname = usePathname() || "/";
  const isAdminRoute = pathname.startsWith("/admin");

  return (
    <>
      <footer className="site-footer site-footer-solid no-print relative z-10 mt-10 w-full">
        <div className="mx-auto max-w-[1440px] px-4 pt-8 pb-24 sm:px-5 sm:pt-10">
          {/* Solid 4-Column Categorized Footer Grid (2x2 clean grid on mobile) */}
          <nav
            aria-label="Footer"
            className="grid grid-cols-2 gap-6 sm:gap-8 lg:grid-cols-4"
          >
            {FOOTER_COLUMNS.map((column) => (
              <div key={column.title}>
                <h2 className="text-sm font-bold tracking-[-0.01em] text-amber-200">
                  {column.title}
                </h2>
                <ul className="mt-3 space-y-2">
                  {column.links.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="text-[13px] font-medium text-white/90 no-underline transition hover:text-white hover:underline"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>

          <div className="mt-8 flex flex-col gap-3 border-t border-white/20 pt-5 text-xs text-white/85 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
            <p className="font-semibold text-white">
              &copy; 2026 {VERIFIED_PORTFOLIO.fullName}. All rights reserved.
            </p>
            <p>
              Email:{" "}
              <a
                href={`mailto:${VERIFIED_PORTFOLIO.contact.email}`}
                className="inline-flex items-center gap-1 font-semibold text-amber-200 underline hover:text-white"
              >
                <Mail size={12} aria-hidden="true" />
                <span>{VERIFIED_PORTFOLIO.contact.email}</span>
              </a>
            </p>
            <div className="flex items-center gap-4">
              <span>Last updated: {lastUpdatedLabel}</span>
              <a
                href="#main-content"
                aria-label="Back to top"
                className="inline-flex items-center gap-1 rounded-[8px] bg-white px-2.5 py-1 font-bold text-black no-underline transition hover:bg-amber-100"
              >
                <ArrowUp size={12} aria-hidden="true" />
                <span>Top</span>
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Ambient Weather Sound Disk + Circular Contact Call Button */}
      {!isAdminRoute ? (
        <>
          <HeritageAudioPlayer />
          <Link
            href="/#contact"
            aria-label="Contact Akhil T J"
            title="Contact"
            className="no-print fixed right-4 bottom-[max(0.875rem,env(safe-area-inset-bottom))] z-40 inline-flex h-11 w-11 items-center justify-center rounded-full border border-black/15 bg-white text-black shadow-md transition hover:scale-105 hover:bg-amber-50 sm:right-5 sm:bottom-5 sm:h-12 sm:w-12"
          >
            <Phone size={19} strokeWidth={2} aria-hidden="true" />
          </Link>
        </>
      ) : null}
    </>
  );
}
