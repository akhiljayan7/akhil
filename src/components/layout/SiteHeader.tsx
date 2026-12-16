"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell, Menu, X } from "lucide-react";
import { ROUTES } from "@/lib/routes";

const PRIMARY_TABS = [
  { href: ROUTES.home, label: "Home" },
  { href: ROUTES.portfolio, label: "Portfolio" },
  { href: ROUTES.careers, label: "Careers" },
  { href: ROUTES.jobs, label: "Notifications" },
  { href: ROUTES.cvBuilder, label: "CV & Letters" },
  { href: ROUTES.employers, label: "Employers" },
];

const EXTRA_MOBILE_LINKS = [
  { href: ROUTES.letterBuilder, label: "Application Letter Builder" },
  { href: ROUTES.resources, label: "Career Resources" },
  { href: ROUTES.careersAccount, label: "Saved Jobs & Alerts" },
];

export function SiteHeader() {
  const pathname = usePathname() || "/";
  const [mobileOpen, setMobileOpen] = useState(false);

  const isAdminRoute = pathname.startsWith("/admin");

  const isTabActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href === "/careers") return pathname === "/careers";
    if (href === "/careers/cv-builder") {
      return pathname === "/careers/cv-builder" || pathname === "/careers/letter-builder";
    }
    return pathname.startsWith(href);
  };

  return (
    <header className="site-header no-print">
      <div className={isAdminRoute ? "mx-auto max-w-7xl" : "brochure-container"}>
        {/* Classic Museum Header Banner */}
        <div className="museum-banner px-4 py-4 sm:px-6 sm:py-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              href={ROUTES.home}
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-3.5 text-white no-underline"
            >
              <span
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded border border-[#6e7b72] bg-[#242826] font-editorial text-lg font-bold tracking-wide text-white"
                aria-hidden="true"
              >
                AT
              </span>
              <span>
                <span className="block font-editorial text-lg font-bold tracking-wide text-white sm:text-xl">
                  Akhil Thattaruparambil Jayan
                </span>
                <span className="block text-xs text-[var(--museum-banner-sub)]">
                  Museology, Heritage Conservation &amp; International Careers · akhiltj.in
                </span>
              </span>
            </Link>

            <div className="hidden text-right text-xs text-[var(--museum-banner-sub)] sm:block">
              <p className="font-semibold text-white">ICOM Individual Member</p>
              <p className="mt-0.5">
                <Link href={ROUTES.careersAccount} className="underline hover:text-white">
                  Saved Jobs &amp; Alerts
                </Link>
                {" · "}
                <Link href={ROUTES.resources} className="underline hover:text-white">
                  Resources
                </Link>
              </p>
            </div>
          </div>
        </div>

        {/* Flat Single-Row Navigation Strip + Responsive Menu Toggle */}
        <div className="museum-nav-strip">
          <div className="flex items-center justify-between px-3 py-2 md:hidden">
            <span className="text-xs font-semibold tracking-wider text-[var(--text-muted)] uppercase">
              Navigation
            </span>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-list"
              className="inline-flex items-center gap-1.5 rounded border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-semibold text-[var(--text-ink)]"
            >
              {mobileOpen ? <X size={15} aria-hidden="true" /> : <Menu size={15} aria-hidden="true" />}
              <span>{mobileOpen ? "Close" : "Menu"}</span>
            </button>
          </div>

          <nav aria-label="Primary">
            {/* Desktop Flat Single-Row Navigation Tabs */}
            <div className="hidden items-center justify-between md:flex">
              <ul className="m-0 flex list-none flex-wrap p-0">
                {PRIMARY_TABS.map((tab) => (
                  <li key={tab.href}>
                    <Link
                      href={tab.href}
                      className="museum-nav-link"
                      aria-current={isTabActive(tab.href) ? "page" : undefined}
                    >
                      {tab.label}
                    </Link>
                  </li>
                ))}
              </ul>

              <Link
                href={ROUTES.resources}
                className="px-4 text-xs font-semibold text-[var(--accent-bronze)] hover:text-[var(--text-ink)] hover:underline"
              >
                Resources →
              </Link>
            </div>

            {/* Mobile Expanded Link Drawer */}
            {mobileOpen ? (
              <ul
                id="mobile-nav-list"
                className="m-0 list-none border-t border-[var(--border-stone)] bg-[var(--bg-surface)] p-2 md:hidden"
              >
                {[...PRIMARY_TABS, ...EXTRA_MOBILE_LINKS].map((item) => {
                  const active = isTabActive(item.href);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        aria-current={active ? "page" : undefined}
                        className={`block rounded px-3 py-2 text-sm font-semibold ${
                          active
                            ? "bg-[var(--accent-forest)] text-white"
                            : "text-[var(--text-ink)] hover:bg-[var(--bg-stone)]"
                        }`}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            ) : null}
          </nav>
        </div>

        {/* Single-Line Latest Notification Strip (Public Pages) */}
        {!isAdminRoute ? (
          <div className="latest-notice-bar flex flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs sm:px-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="notice-new-badge">Notice Board</span>
              <Link
                href={ROUTES.jobs}
                className="inline-flex items-center gap-1.5 font-medium text-[var(--text-ink)] hover:text-[var(--accent-forest)] hover:underline"
              >
                <Bell size={13} className="shrink-0 text-[var(--accent-bronze)]" aria-hidden="true" />
                <span>
                  Open calls, conservation fellowships &amp; international heritage job notifications
                </span>
              </Link>
            </div>
            <Link
              href={ROUTES.jobs}
              className="font-semibold text-[var(--accent-bronze)] hover:text-[var(--text-ink)] hover:underline"
            >
              View Notifications →
            </Link>
          </div>
        ) : null}
      </div>
    </header>
  );
}
