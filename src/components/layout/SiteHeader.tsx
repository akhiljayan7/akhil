"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { ROUTES } from "@/lib/routes";

const PRIMARY_LINKS = [
  { href: ROUTES.portfolio, label: "Portfolio" },
  { href: ROUTES.careers, label: "Careers" },
  { href: ROUTES.jobs, label: "Notifications" },
  { href: ROUTES.cvBuilder, label: "CV & Letters" },
  { href: ROUTES.resources, label: "Resources" },
  { href: ROUTES.employers, label: "Employers" },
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
    <header className="site-header no-print">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-4 sm:px-10">
        {/* Understated Editorial Signature */}
        <Link
          href={ROUTES.home}
          onClick={() => setMobileOpen(false)}
          className="group flex shrink-0 items-baseline gap-3 whitespace-nowrap text-[var(--text-ink)] no-underline"
        >
          <span className="font-editorial text-xl tracking-tight text-[var(--text-ink)] sm:text-2xl">
            Akhil TJ
          </span>
          <span className="hidden text-xs tracking-wide text-[var(--text-muted)] xl:inline">
            Museology &amp; Heritage Careers
          </span>
        </Link>

        {/* Desktop Underlined Navigation (Zero boxes, zero dropdown bloat) */}
        <nav aria-label="Primary" className="hidden items-center gap-6 lg:flex lg:gap-7">
          {PRIMARY_LINKS.map((item) => (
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
            href={ROUTES.careersAccount}
            className="whitespace-nowrap text-xs font-medium text-[var(--text-muted)] underline decoration-[var(--border-strong)] underline-offset-4 hover:text-[var(--text-ink)]"
          >
            Saved &amp; Alerts
          </Link>
        </nav>

        {/* Mobile & Tablet Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="gallery-mobile-menu"
          className="inline-flex shrink-0 items-center gap-1.5 border border-[var(--border-stone)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--text-ink)] lg:hidden"
        >
          {mobileOpen ? <X size={15} aria-hidden="true" /> : <Menu size={15} aria-hidden="true" />}
          <span>{mobileOpen ? "Close" : "Menu"}</span>
        </button>
      </div>

      {/* Mobile & Tablet Drawer */}
      {mobileOpen ? (
        <nav
          id="gallery-mobile-menu"
          aria-label="Mobile navigation"
          className="border-t border-[var(--border-stone)] bg-[var(--bg-surface)] px-5 py-4 lg:hidden"
        >
          <ul className="space-y-1">
            <li>
              <Link
                href={ROUTES.home}
                onClick={() => setMobileOpen(false)}
                aria-current={pathname === "/" ? "page" : undefined}
                className="block border-b border-[var(--border-stone)] py-2.5 text-sm font-medium text-[var(--text-ink)]"
              >
                Home
              </Link>
            </li>
            {PRIMARY_LINKS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  aria-current={isLinkActive(item.href) ? "page" : undefined}
                  className="block border-b border-[var(--border-stone)] py-2.5 text-sm font-medium text-[var(--text-ink)]"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href={ROUTES.letterBuilder}
                onClick={() => setMobileOpen(false)}
                className="block border-b border-[var(--border-stone)] py-2.5 text-sm font-medium text-[var(--text-muted)]"
              >
                Application Letter Builder
              </Link>
            </li>
            <li>
              <Link
                href={ROUTES.careersAccount}
                onClick={() => setMobileOpen(false)}
                className="block py-2.5 text-sm font-medium text-[var(--accent-bronze)]"
              >
                Saved Jobs &amp; Alerts
              </Link>
            </li>
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
