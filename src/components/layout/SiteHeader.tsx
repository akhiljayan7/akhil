"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bookmark,
  ChevronRight,
  Menu,
  Shield,
  X,
} from "lucide-react";
import { PUBLIC_FEATURE_FLAGS } from "@/lib/feature-flags";
import { ROUTES } from "@/lib/routes";
import { BrandMark } from "./BrandLogo";

const DESKTOP_UTILITY_LINKS = [
  { href: ROUTES.resources, label: "Career resources" },
  { href: ROUTES.careersAccount, label: "Job alerts" },
  { href: ROUTES.disclosures, label: "Disclosures" },
];

const DESKTOP_PRIMARY_LINKS = [
  { href: ROUTES.portfolio, label: "Portfolio" },
  { href: ROUTES.jobs, label: "Jobs" },
  { href: ROUTES.cvBuilder, label: "CV and letter tools" },
  { href: ROUTES.employers, label: "Submit a job" },
  { href: "/#contact", label: "Contact" },
];

const DRAWER_PRIMARY_LINKS = [
  { href: ROUTES.home, label: "Home" },
  { href: ROUTES.portfolio, label: "Portfolio" },
  { href: ROUTES.jobs, label: "Jobs" },
  { href: ROUTES.cvBuilder, label: "CV and letter tools" },
  { href: ROUTES.letterBuilder, label: "Letter builder" },
  { href: ROUTES.resources, label: "Career resources" },
  { href: ROUTES.employers, label: "Submit a job" },
  { href: ROUTES.careersAccount, label: "Job alerts" },
  { href: "/#contact", label: "Contact" },
  ...(PUBLIC_FEATURE_FLAGS.showAcknowledgementsNavLink
    ? [{ href: ROUTES.acknowledgements, label: "Acknowledgements" }]
    : []),
];

export function SiteHeader() {
  const pathname = usePathname() || "/";
  const [mobileOpen, setMobileOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  const isLinkActive = (href: string) => {
    if (href === "/#contact") return false;
    if (href === ROUTES.cvBuilder) {
      return pathname === ROUTES.cvBuilder || pathname === ROUTES.letterBuilder;
    }
    if (href === ROUTES.home) return pathname === "/";
    return pathname.startsWith(href);
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (mobileOpen) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [mobileOpen]);

  return (
    <header className="site-header no-print sticky top-0 z-40 shadow-xs">
      {/* Row 1: Vibrant Gradient Utility Bar (DHL Top Bar Pattern — Brand + Portal Utilities) */}
      <div className="dhl-utility-bar text-white">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-3 px-4 py-2 sm:px-5 sm:py-2.5">
          <Link
            href={ROUTES.home}
            onClick={() => setMobileOpen(false)}
            className="flex min-w-0 items-center gap-2.5 text-white no-underline"
          >
            <BrandMark size={38} />
            <span className="min-w-0">
              <span className="block truncate text-[15px] leading-tight font-bold tracking-[-0.02em] text-white sm:text-[18px]">
                Akhil T J
              </span>
              <span className="block truncate text-[11px] leading-tight font-medium tracking-[-0.01em] text-white/85 sm:text-[12px]">
                Museologist and heritage professional
              </span>
            </span>
          </Link>

          {/* Desktop Right Utility Links */}
          <div className="hidden items-center gap-5 text-xs font-semibold md:flex">
            {DESKTOP_UTILITY_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-white/90 no-underline transition hover:text-white hover:underline"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href={ROUTES.adminLogin}
              className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5 text-white no-underline ring-1 ring-white/30 transition hover:bg-white/25"
            >
              <Shield size={13} aria-hidden="true" />
              <span>Admin sign in</span>
            </Link>
          </div>

          {/* Mobile Single Crisp Menu Trigger (DHL Mobile Header) */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label="Open navigation menu"
            className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-[10px] bg-white px-3 py-1.5 text-[13px] font-bold text-black shadow-xs md:hidden"
          >
            <Menu size={16} aria-hidden="true" />
            <span>Menu</span>
          </button>
        </div>
      </div>

      {/* Row 2 (Desktop): Clean Bright White Primary Navigation Bar (DHL Nav Row) */}
      <div className="hidden border-b border-black/10 bg-white/95 md:block">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-5">
          <nav aria-label="Primary" className="flex items-center gap-6">
            {DESKTOP_PRIMARY_LINKS.map((item) => {
              const active = isLinkActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative inline-flex items-center border-b-2 py-3 text-[14px] font-semibold tracking-[-0.015em] no-underline transition ${
                    active
                      ? "border-[var(--accent-bronze)] text-[var(--accent-forest)]"
                      : "border-transparent text-slate-700 hover:border-black/20 hover:text-black"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <Link
            href={ROUTES.careersAccount}
            className="inline-flex items-center gap-1.5 rounded-[8px] border border-[var(--accent-forest)]/25 bg-[var(--bg-ivory)] px-3 py-1.5 text-xs font-semibold text-[var(--accent-forest)] no-underline transition hover:border-[var(--accent-forest)]"
          >
            <Bookmark size={13} aria-hidden="true" />
            <span>Saved jobs</span>
          </Link>
        </div>
      </div>

      {/* Mobile Full-Height Modal Drawer (DHL Mobile Menu) */}
      <dialog
        ref={dialogRef}
        id="mobile-nav-drawer"
        aria-label="Full website navigation"
        onCancel={(event) => {
          event.preventDefault();
          setMobileOpen(false);
        }}
        onClick={(event) => {
          if (event.target === dialogRef.current) {
            setMobileOpen(false);
          }
        }}
        className="mobile-nav-dialog pointer-events-auto md:hidden"
      >
        <div className="ml-auto flex h-full w-[min(22rem,88dvw)] justify-end">
          <div className="mobile-nav-panel flex h-full w-full flex-col bg-white text-left text-black shadow-2xl">
            <div className="dhl-utility-bar flex items-center justify-between gap-3 px-5 py-4 text-white">
              <div className="flex min-w-0 items-center gap-2.5">
                <BrandMark size={34} />
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold tracking-[-0.02em] text-white">
                    Akhil T J
                  </p>
                  <p className="truncate text-xs text-white/85">
                    Museologist and heritage professional
                  </p>
                </div>
              </div>

              <button
                type="button"
                autoFocus
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-white/20 text-white hover:bg-white/30"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile navigation" className="flex-1 overflow-y-auto px-4 py-2">
              <ul className="divide-y divide-black/[0.08]">
                {DRAWER_PRIMARY_LINKS.map((item) => {
                  const active = isLinkActive(item.href);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        aria-current={active ? "page" : undefined}
                        className={`flex min-h-[48px] items-center justify-between px-2 py-2.5 text-[15px] font-medium tracking-[-0.015em] no-underline transition ${
                          active
                            ? "font-bold text-[var(--accent-forest)]"
                            : "text-black/85 hover:text-black"
                        }`}
                      >
                        <span>{item.label}</span>
                        <ChevronRight size={16} className="text-[var(--accent-bronze)]" aria-hidden="true" />
                      </Link>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-4 border-t border-black/15 pt-4">
                <Link
                  href={ROUTES.adminLogin}
                  onClick={() => setMobileOpen(false)}
                  className="dhl-utility-bar flex min-h-[48px] items-center justify-between rounded-[12px] px-4 py-2.5 text-[14px] font-bold text-white no-underline shadow-xs"
                >
                  <span className="inline-flex items-center gap-2">
                    <Shield size={16} aria-hidden="true" />
                    <span>Administrator sign in</span>
                  </span>
                  <ChevronRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </nav>
          </div>
        </div>
      </dialog>
    </header>
  );
}
