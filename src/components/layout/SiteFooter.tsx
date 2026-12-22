"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Mail } from "lucide-react";
import { VERIFIED_PORTFOLIO } from "@/data/verified-profile";
import { PUBLIC_FEATURE_FLAGS } from "@/lib/feature-flags";
import { ROUTES } from "@/lib/routes";

export function SiteFooter({ lastUpdatedLabel = "22 December 2026" }: { lastUpdatedLabel?: string }) {
  const pathname = usePathname() || "/";
  if (pathname.startsWith("/admin")) {
    return null;
  }

  return (
    <footer className="site-footer no-print relative z-10 mt-16 w-full">
      {/* Main Accent Footer Band */}
      <div className="site-footer-solid">
        <div className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 sm:py-14">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-4">
              <p className="text-xl font-bold tracking-[-0.03em]">Akhil T J</p>
              <p className="mt-2 max-w-xs text-sm opacity-80">
                Museologist and heritage professional. Portfolio and international museum job listings.
              </p>
            </div>

            <nav
              aria-label="Footer"
              className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-8"
            >
              <div>
                <h2 className="text-xs font-semibold uppercase tracking-wider opacity-65">
                  Portfolio
                </h2>
                <ul className="mt-3 space-y-2 text-sm font-medium">
                  <li>
                    <Link href={ROUTES.portfolio} className="no-underline hover:underline">
                      Full portfolio
                    </Link>
                  </li>
                  <li>
                    <Link href={`${ROUTES.portfolio}#vazhachal`} className="no-underline hover:underline">
                      Vazhachal museum
                    </Link>
                  </li>
                  <li>
                    <Link href={`${ROUTES.portfolio}#assf-manuscripts`} className="no-underline hover:underline">
                      Conservation
                    </Link>
                  </li>
                  <li>
                    <Link href={`${ROUTES.portfolio}#exhibitions`} className="no-underline hover:underline">
                      Exhibitions
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <h2 className="text-xs font-semibold uppercase tracking-wider opacity-65">
                  Job listings
                </h2>
                <ul className="mt-3 space-y-2 text-sm font-medium">
                  <li>
                    <Link href={ROUTES.jobs} className="no-underline hover:underline">
                      Browse all jobs
                    </Link>
                  </li>
                  <li>
                    <Link href={ROUTES.employers} className="no-underline hover:underline">
                      Submit a listing
                    </Link>
                  </li>
                  <li>
                    <Link href="/#contact" className="no-underline hover:underline">
                      Contact
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <h2 className="text-xs font-semibold uppercase tracking-wider opacity-65">
                  Legal
                </h2>
                <ul className="mt-3 space-y-2 text-sm font-medium">
                  <li>
                    <Link href={ROUTES.privacy} className="no-underline hover:underline">
                      Privacy policy
                    </Link>
                  </li>
                  <li>
                    <Link href={ROUTES.terms} className="no-underline hover:underline">
                      Terms
                    </Link>
                  </li>
                  <li>
                    <Link href={ROUTES.disclosures} className="no-underline hover:underline">
                      Disclosures
                    </Link>
                  </li>
                  {PUBLIC_FEATURE_FLAGS.showAdminFooterLink ? (
                    <li>
                      <Link href={ROUTES.adminLogin} className="no-underline hover:underline">
                        Admin
                      </Link>
                    </li>
                  ) : null}
                </ul>
              </div>
            </nav>
          </div>
        </div>
      </div>

      {/* Slim Dark Bottom Legal Sub-Bar (Higgsfield Format) */}
      <div className="border-t border-white/10 bg-[#0a0a0c] text-xs text-zinc-400">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-2 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p className="font-medium text-zinc-200">
            &copy; 2026 {VERIFIED_PORTFOLIO.fullName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={`mailto:${VERIFIED_PORTFOLIO.contact.email}`}
              className="inline-flex items-center gap-1.5 text-zinc-300 no-underline hover:text-white"
            >
              <Mail size={12} aria-hidden="true" />
              <span>{VERIFIED_PORTFOLIO.contact.email}</span>
            </a>
            <span>Updated {lastUpdatedLabel}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
