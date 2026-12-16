"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUp, Mail, PenLine } from "lucide-react";
import { VERIFIED_PORTFOLIO } from "@/data/verified-profile";
import { PUBLIC_FEATURE_FLAGS } from "@/lib/feature-flags";
import { ROUTES } from "@/lib/routes";
import { HeritageAudioPlayer } from "./HeritageAudioPlayer";

const FOOTER_COLUMNS = [
  {
    title: "Portfolio",
    accentClass: "text-[var(--accent-forest)]",
    links: [
      { href: ROUTES.portfolio, label: "Portfolio" },
      { href: `${ROUTES.portfolio}#vazhachal`, label: "Vazhachal Forest Museum" },
      { href: `${ROUTES.portfolio}#assf-manuscripts`, label: "Manuscript conservation" },
      { href: `${ROUTES.portfolio}#exhibitions`, label: "Exhibitions" },
    ],
  },
  {
    title: "Careers",
    accentClass: "text-[var(--accent-bronze)]",
    links: [
      { href: ROUTES.jobs, label: "Jobs" },
      { href: ROUTES.resources, label: "Career resources" },
      { href: ROUTES.employers, label: "Submit a job" },
      { href: ROUTES.careersAccount, label: "Job alerts" },
    ],
  },
  {
    title: "CV and letter tools",
    accentClass: "text-indigo-700",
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
    accentClass: "text-slate-900",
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
      <footer className="site-footer no-print relative z-10 mx-auto w-full max-w-[1440px] px-4 pt-8 pb-24 sm:px-5">
        <div className="colourful-card overflow-hidden rounded-[18px]">
          <div
            aria-hidden="true"
            className="h-1.5 w-full bg-gradient-to-r from-[var(--accent-forest)] via-[var(--accent-bronze)] to-indigo-600"
          />

          <div className="px-6 py-7">
            {/* DHL-Style 4-Column Categorized Footer Grid */}
            <nav
              aria-label="Footer"
              className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4"
            >
              {FOOTER_COLUMNS.map((column) => (
                <div key={column.title}>
                  <h2 className={`text-sm font-bold tracking-[-0.01em] ${column.accentClass}`}>
                    {column.title}
                  </h2>
                  <ul className="mt-3 space-y-2">
                    {column.links.map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          className="text-[13px] font-medium text-[#334155] no-underline transition hover:text-black hover:underline"
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </nav>

            <div className="mt-7 flex flex-col gap-3 border-t border-black/[0.08] pt-5 text-xs text-[#475569] sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
              <p className="font-medium text-slate-900">
                &copy; 2026 {VERIFIED_PORTFOLIO.fullName}. All rights reserved.
              </p>
              <p>
                Email:{" "}
                <a
                  href={`mailto:${VERIFIED_PORTFOLIO.contact.email}`}
                  className="inline-flex items-center gap-1 font-semibold text-black underline"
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
                  className="inline-flex items-center gap-1 rounded-[8px] border border-black/15 bg-white px-2.5 py-1 font-semibold text-black no-underline hover:border-black"
                >
                  <ArrowUp size={12} aria-hidden="true" />
                  <span>Top</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Ambient Kerala Heritage Audio Disk + Contact Button */}
      {!isAdminRoute ? (
        <>
          <HeritageAudioPlayer />
          <Link
            href="/#contact"
            className="frosted-pill no-print fixed right-5 bottom-5 z-40 inline-flex items-center gap-2 rounded-[14px] px-4 py-2.5 text-[13px] font-semibold tracking-[-0.02em] text-black no-underline shadow-sm transition hover:bg-white"
          >
            <PenLine size={14} strokeWidth={2} aria-hidden="true" />
            <span>Contact</span>
          </Link>
        </>
      ) : null}
    </>
  );
}
