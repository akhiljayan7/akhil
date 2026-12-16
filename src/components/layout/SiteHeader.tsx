"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { VERIFIED_PORTFOLIO } from "@/data/verified-profile";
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
    <header className="site-header pointer-events-none no-print px-5 pt-5">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4">
        {/* Top-Left: Domain Emblem + Circular Avatar + Stacked Name & Title */}
        <Link
          href={ROUTES.home}
          onClick={() => setMobileOpen(false)}
          className="frosted-pill pointer-events-auto flex shrink-0 items-center gap-2.5 rounded-[12px] p-1 text-black no-underline md:pr-3.5"
        >
          <span className="flex shrink-0 items-center gap-1.5">
            <BrandMark size={38} />
            <img
              src={VERIFIED_PORTFOLIO.portraitImage}
              alt="Akhil Thattaruparambil Jayan"
              width={38}
              height={38}
              className="h-[38px] w-[38px] shrink-0 rounded-full border border-black/[0.08] object-cover shadow-xs"
            />
          </span>
          <span className="hidden md:block">
            <span className="block text-[14px] leading-tight font-bold tracking-[-0.02em] text-black">
              Akhil TJ <span className="font-medium text-black/45">· akhiltj.in</span>
            </span>
            <span className="block text-[13px] leading-tight font-medium tracking-[-0.02em] text-black/55">
              Museologist &amp; Heritage Professional
            </span>
          </span>
        </Link>

        {/* Top-Right: Compact Frosted Translucent Navigation Pill */}
        <div className="pointer-events-auto relative">
          <nav
            aria-label="Primary"
            className="frosted-pill flex items-center gap-5 rounded-[10px] px-4 py-2.5"
          >
            {/* Desktop Clean Unboxed Links */}
            <div className="hidden items-center gap-5 md:flex">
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

            {/* Mobile Clean Links + Toggle Inside Same Compact Frosted Pill */}
            <div className="flex items-center gap-3.5 md:hidden">
              <Link
                href={ROUTES.portfolio}
                onClick={() => setMobileOpen(false)}
                className="gallery-nav-link"
                aria-current={pathname === "/portfolio" ? "page" : undefined}
              >
                Works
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
                className="inline-flex items-center gap-1 text-[14px] font-medium tracking-[-0.02em] text-black/75 hover:text-black"
              >
                {mobileOpen ? <X size={15} aria-hidden="true" /> : <Menu size={15} aria-hidden="true" />}
              </button>
            </div>
          </nav>

          {/* Frosted Mobile Menu Sheet */}
          {mobileOpen ? (
            <nav
              id="frosted-mobile-drawer"
              aria-label="Full navigation"
              className="frosted-pill absolute top-full right-0 mt-2 w-56 rounded-[12px] p-2 shadow-sm md:hidden"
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
