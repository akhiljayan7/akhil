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
  { href: ROUTES.cvBuilder, label: "CV and letter tools" },
  { href: "/#contact", label: "Contact" },
];

const ALL_MENU_LINKS = [
  { href: ROUTES.home, label: "Home" },
  { href: ROUTES.portfolio, label: "Portfolio" },
  { href: ROUTES.jobs, label: "Jobs" },
  { href: ROUTES.cvBuilder, label: "CV and letter tools" },
  { href: ROUTES.letterBuilder, label: "Letter builder" },
  { href: ROUTES.resources, label: "Career resources" },
  { href: ROUTES.employers, label: "Submit a job" },
  { href: ROUTES.careersAccount, label: "Job alerts" },
  { href: "/#contact", label: "Contact" },
  { href: "/acknowledgements", label: "Acknowledgements" },
];

export function SiteHeader() {
  const pathname = usePathname() || "/";
  const [mobileOpen, setMobileOpen] = useState(false);

  const isLinkActive = (href: string) => {
    if (href === "/#contact") return false;
    if (href === ROUTES.cvBuilder) {
      return pathname === ROUTES.cvBuilder || pathname === ROUTES.letterBuilder;
    }
    return pathname.startsWith(href);
  };

  return (
    <header className="site-header pointer-events-none no-print px-5 pt-5">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4">
        {/* Top-Left: ATJ Emblem + Name & Title */}
        <Link
          href={ROUTES.home}
          onClick={() => setMobileOpen(false)}
          className="frosted-pill pointer-events-auto flex shrink-0 items-center gap-3 rounded-[12px] p-1.5 text-black no-underline md:pr-4"
        >
          <BrandMark size={42} />
          <span className="hidden md:block">
            <span className="block text-[18px] leading-tight font-bold tracking-[-0.02em] text-black">
              Akhil T J
            </span>
            <span className="block text-[14px] leading-tight font-medium tracking-[-0.015em] text-black/65">
              Museologist and heritage professional
            </span>
          </span>
        </Link>

        {/* Top-Right: Compact Frosted Translucent Navigation Pill */}
        <div className="pointer-events-auto relative">
          <nav
            aria-label="Primary"
            className="frosted-pill flex items-center gap-5 rounded-[10px] px-4 py-2.5"
          >
            {/* Desktop Clean Links */}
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
            </div>

            {/* Mobile Clean Links + Menu Toggle */}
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
