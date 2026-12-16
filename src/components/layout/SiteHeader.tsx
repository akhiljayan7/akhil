"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { ROUTES } from "@/lib/routes";
import { BrandMark } from "./BrandLogo";

const DESKTOP_LINKS = [
  { href: ROUTES.portfolio, label: "Portfolio" },
  { href: ROUTES.jobs, label: "Jobs" },
  { href: ROUTES.cvBuilder, label: "Builders" },
  { href: ROUTES.careers, label: "Careers" },
];

const ALL_MENU_LINKS = [
  { href: ROUTES.home, label: "Home" },
  { href: ROUTES.portfolio, label: "Portfolio" },
  { href: ROUTES.jobs, label: "Job Notifications" },
  { href: ROUTES.careers, label: "Careers Hub" },
  { href: ROUTES.cvBuilder, label: "CV Builder" },
  { href: ROUTES.letterBuilder, label: "Letter Builder" },
  { href: ROUTES.resources, label: "Resources" },
  { href: ROUTES.employers, label: "For Employers" },
  { href: ROUTES.careersAccount, label: "Saved Jobs & Alerts" },
];

export function SiteHeader() {
  const pathname = usePathname() || "/";
  const [mobileOpen, setMobileOpen] = useState(false);

  const isLinkActive = (href: string) => {
    if (href === "/careers") return pathname === "/careers";
    if (href === "/careers/cv-builder") {
      return pathname === "/careers/cv-builder" || pathname === "/careers/letter-builder";
    }
    return pathname.startsWith(href);
  };

  return (
    <header className="site-header pointer-events-none no-print px-5 pt-4 sm:pt-5">
      <div className="frosted-pill pointer-events-auto relative mx-auto flex max-w-[1440px] items-center justify-between gap-4 rounded-[16px] px-3.5 py-2 shadow-sm sm:px-5 sm:py-2.5">
        {/* Top-Left: ATJ Emblem + Larger Name & Headline */}
        <Link
          href={ROUTES.home}
          onClick={() => setMobileOpen(false)}
          className="flex min-w-0 shrink-0 items-center gap-3 text-black no-underline"
        >
          <BrandMark size={42} />
          <span className="min-w-0">
            <span className="block truncate text-[16px] leading-tight font-bold tracking-[-0.02em] text-black sm:text-[18px]">
              Akhil T J
            </span>
            <span className="hidden truncate text-[13px] leading-tight font-medium tracking-[-0.015em] text-black/65 sm:block sm:text-[14px]">
              Museologist &amp; Heritage Professional
            </span>
          </span>
        </Link>

        {/* Top-Right: Unified Clean Navigation Links */}
        <div className="relative flex shrink-0 items-center">
          <nav aria-label="Primary" className="flex items-center gap-5">
            {/* Desktop Clean Unboxed Links */}
            <div className="hidden items-center gap-6 md:flex">
              {DESKTOP_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="gallery-nav-link"
                  aria-current={isLinkActive(item.href) ? "page" : undefined}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href={ROUTES.employers}
                className="gallery-nav-link"
                aria-current={pathname.startsWith(ROUTES.employers) ? "page" : undefined}
              >
                Employers
              </Link>
            </div>

            {/* Mobile Compact Links + Drawer Toggle */}
            <div className="flex items-center gap-3.5 md:hidden">
              <Link
                href={ROUTES.portfolio}
                onClick={() => setMobileOpen(false)}
                className="gallery-nav-link"
                aria-current={pathname === "/portfolio" ? "page" : undefined}
              >
                Portfolio
              </Link>
              <Link
                href={ROUTES.jobs}
                onClick={() => setMobileOpen(false)}
                className="gallery-nav-link"
                aria-current={pathname.startsWith(ROUTES.jobs) ? "page" : undefined}
              >
                Jobs
              </Link>
              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-expanded={mobileOpen}
                aria-controls="frosted-mobile-drawer"
                aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
                className="inline-flex h-8 w-8 items-center justify-center rounded-[8px] border border-black/10 text-black/75 hover:text-black"
              >
                {mobileOpen ? <X size={16} aria-hidden="true" /> : <Menu size={16} aria-hidden="true" />}
              </button>
            </div>
          </nav>

          {/* Frosted Mobile Menu Sheet */}
          {mobileOpen ? (
            <nav
              id="frosted-mobile-drawer"
              aria-label="Full navigation"
              className="frosted-pill absolute top-full right-0 mt-3 w-56 rounded-[12px] p-2 shadow-md md:hidden"
            >
              <ul className="space-y-0.5">
                {ALL_MENU_LINKS.map((item) => {
                  const active = pathname === item.href;
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className={`block rounded-[8px] px-3 py-2 text-[14px] font-medium tracking-[-0.02em] ${
                          active
                            ? "bg-black text-white"
                            : "text-black/70 hover:bg-black/[0.04] hover:text-black"
                        }`}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
          ) : null}
        </div>
      </div>
    </header>
  );
}
