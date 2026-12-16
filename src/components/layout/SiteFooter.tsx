"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { PenLine } from "lucide-react";
import { VERIFIED_PORTFOLIO } from "@/data/verified-profile";
import { PUBLIC_FEATURE_FLAGS } from "@/lib/feature-flags";
import { ROUTES } from "@/lib/routes";
import { HeritageAudioPlayer } from "./HeritageAudioPlayer";

const BASE_FOOTER_LINKS = [
  { href: ROUTES.portfolio, label: "Portfolio" },
  { href: ROUTES.jobs, label: "Jobs" },
  { href: ROUTES.cvBuilder, label: "CV and letter tools" },
  { href: ROUTES.resources, label: "Career resources" },
  { href: ROUTES.employers, label: "Submit a job" },
  { href: ROUTES.careersAccount, label: "Job alerts" },
  ...(PUBLIC_FEATURE_FLAGS.showAcknowledgementsNavLink
    ? [{ href: ROUTES.acknowledgements, label: "Acknowledgements" }]
    : []),
  { href: ROUTES.privacy, label: "Privacy" },
  { href: ROUTES.terms, label: "Terms" },
  { href: ROUTES.disclosures, label: "Disclosures" },
  { href: "/#contact", label: "Contact" },
];

const FOOTER_LINKS = PUBLIC_FEATURE_FLAGS.showAdminFooterLink
  ? [...BASE_FOOTER_LINKS, { href: ROUTES.adminLogin, label: "Admin sign in" }]
  : BASE_FOOTER_LINKS;

export function SiteFooter({ lastUpdatedLabel = "16 December 2026" }: { lastUpdatedLabel?: string }) {
  const pathname = usePathname() || "/";
  const isAdminRoute = pathname.startsWith("/admin");

  return (
    <>
      <footer className="site-footer no-print relative z-10 mx-auto w-full max-w-[1440px] px-5 pt-8 pb-24">
        <div className="colourful-card rounded-[16px] px-6 py-5">
          <nav
            aria-label="Footer"
            className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6 sm:gap-y-2"
          >
            {FOOTER_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-[14px] font-semibold tracking-[-0.02em] text-[#475569] transition hover:text-black"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="mt-4 flex flex-col gap-2 border-t border-black/[0.08] pt-4 text-xs text-[#64748b] sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
            <p>
              &copy; 2026 {VERIFIED_PORTFOLIO.fullName}. All rights reserved.
            </p>
            <p>
              Email:{" "}
              <a
                href={`mailto:${VERIFIED_PORTFOLIO.contact.email}`}
                className="font-medium text-black underline"
              >
                {VERIFIED_PORTFOLIO.contact.email}
              </a>
            </p>
            <p>Last updated: {lastUpdatedLabel}</p>
          </div>
        </div>
      </footer>

      {/* Ambient Kerala Heritage Audio Disk + Contact Button */}
      {!isAdminRoute ? (
        <>
          <HeritageAudioPlayer />
          <Link
            href="/#contact"
            className="frosted-pill no-print fixed right-5 bottom-5 z-40 inline-flex items-center gap-2 rounded-[14px] px-4 py-2.5 text-[13px] font-semibold tracking-[-0.02em] text-black no-underline transition hover:bg-white"
          >
            <PenLine size={14} strokeWidth={2} aria-hidden="true" />
            <span>Contact</span>
          </Link>
        </>
      ) : null}
    </>
  );
}
