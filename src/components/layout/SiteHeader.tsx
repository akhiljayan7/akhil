"use client";

import { useCallback, useEffect, useRef, useState } from "react";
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
import { AtmosphereQuickStrip } from "./AtmosphericEffects";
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

const MOBILE_QUICK_LINKS = [
  { href: ROUTES.portfolio, label: "Portfolio" },
  { href: ROUTES.jobs, label: "Jobs" },
  { href: ROUTES.cvBuilder, label: "CV tools" },
  { href: ROUTES.resources, label: "Resources" },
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

const DRAWER_TRANSITION_MS = 280;

export function SiteHeader() {
  const pathname = usePathname() || "/";
  const [mobileOpen, setMobileOpen] = useState(false);
  const [drawerVisible, setDrawerVisible] = useState(false);
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const closeTimerRef = useRef<number | null>(null);

  const isLinkActive = (href: string) => {
    if (href === "/#contact") return false;
    if (href === ROUTES.cvBuilder) {
      return pathname === ROUTES.cvBuilder || pathname === ROUTES.letterBuilder;
    }
    if (href === ROUTES.home) return pathname === "/";
    return pathname.startsWith(href);
  };

  const openDrawer = useCallback(() => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setMobileOpen(true);
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
    requestAnimationFrame(() => {
      requestAnimationFrame(() => setDrawerVisible(true));
    });
  }, []);

  const closeDrawer = useCallback(() => {
    setMobileOpen(false);
    setDrawerVisible(false);
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
    }
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    closeTimerRef.current = window.setTimeout(
      () => {
        const dialog = dialogRef.current;
        if (dialog?.open) {
          dialog.close();
        }
        closeTimerRef.current = null;
      },
      reduced ? 0 : DRAWER_TRANSITION_MS
    );
  }, []);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  return (
    <header className="site-header no-print sticky top-0 z-40 shadow-xs">
      {/* Row 1: Solid Brand Theme Utility Bar */}
      <div className="dhl-utility-bar text-white">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-3 px-4 py-2 sm:px-5 sm:py-2.5">
          <Link
            href={ROUTES.home}
            onClick={() => closeDrawer()}
            className="flex min-w-0 items-center gap-2.5 text-white no-underline"
          >
            <BrandMark size={38} />
            <span className="min-w-0">
              <span className="block truncate text-[15px] leading-tight font-bold tracking-[-0.02em] text-white sm:text-[18px]">
                Akhil T J
              </span>
              <span className="block truncate text-[11px] leading-tight font-medium tracking-[-0.01em] text-white/90 sm:text-[12px]">
                Museologist and heritage professional
              </span>
            </span>
          </Link>

          {/* Desktop Right Solid Utility Links */}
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
              className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-slate-900 no-underline transition hover:bg-amber-100"
            >
              <Shield size={13} aria-hidden="true" />
              <span>Admin sign in</span>
            </Link>
          </div>

          {/* Mobile Single Crisp Menu Trigger */}
          <button
            type="button"
            onClick={() => openDrawer()}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label="Open navigation menu"
            className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-[10px] bg-white px-3 py-1.5 text-[13px] font-bold text-black shadow-xs transition active:scale-95 md:hidden"
          >
            <Menu size={16} aria-hidden="true" />
            <span>Menu</span>
          </button>
        </div>
      </div>

      {/* Row 2 (Mobile): Fast 1-Tap Horizontal App Strip */}
      <div className="border-b border-slate-200 bg-white md:hidden">
        <nav
          aria-label="Quick navigation"
          className="no-scrollbar flex items-center gap-1.5 overflow-x-auto px-3 py-1.5"
        >
          {MOBILE_QUICK_LINKS.map((item) => {
            const active = isLinkActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`inline-flex min-h-[36px] shrink-0 items-center rounded-full px-3 text-[13px] font-semibold whitespace-nowrap no-underline transition ${
                  active
                    ? "bg-[var(--accent-forest)] text-white"
                    : "bg-slate-100 text-slate-800 hover:bg-slate-200"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Row 2 (Desktop): Solid Pure White Primary Navigation Bar */}
      <div className="hidden border-b border-slate-200 bg-white md:block">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-5">
          <nav aria-label="Primary" className="flex items-center gap-6">
            {DESKTOP_PRIMARY_LINKS.map((item) => {
              const active = isLinkActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`desktop-nav-link inline-flex items-center py-3 text-[14px] font-semibold tracking-[-0.015em] no-underline transition-colors ${
                    active ? "text-[var(--accent-forest)]" : "text-slate-700 hover:text-black"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <Link
            href={ROUTES.careersAccount}
            className="inline-flex items-center gap-1.5 rounded-[8px] border border-[var(--accent-forest)] bg-[var(--accent-forest)] px-3 py-1.5 text-xs font-semibold text-white no-underline transition hover:bg-[var(--accent-forest-hover)]"
          >
            <Bookmark size={13} aria-hidden="true" />
            <span>Saved jobs</span>
          </Link>
        </div>
      </div>

      {/* Mobile Full-Height Modal Drawer with Smooth Open & Close Transitions */}
      <dialog
        ref={dialogRef}
        id="mobile-nav-drawer"
        data-state={drawerVisible ? "open" : "closed"}
        aria-label="Full website navigation"
        onCancel={(event) => {
          event.preventDefault();
          closeDrawer();
        }}
        onClick={(event) => {
          if (event.target === dialogRef.current) {
            closeDrawer();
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
                  <p className="truncate text-xs text-white/90">
                    Museologist and heritage professional
                  </p>
                </div>
              </div>

              <button
                type="button"
                autoFocus
                onClick={() => closeDrawer()}
                aria-label="Close navigation menu"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-white text-black transition active:scale-95"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile navigation" className="flex-1 overflow-y-auto px-4 py-2">
              <ul className="divide-y divide-slate-200">
                {DRAWER_PRIMARY_LINKS.map((item) => {
                  const active = isLinkActive(item.href);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => closeDrawer()}
                        aria-current={active ? "page" : undefined}
                        className={`flex min-h-[48px] items-center justify-between px-2 py-2.5 text-[15px] font-medium tracking-[-0.015em] no-underline transition-all duration-150 hover:translate-x-1 ${
                          active
                            ? "font-bold text-[var(--accent-forest)]"
                            : "text-slate-800 hover:text-black"
                        }`}
                      >
                        <span>{item.label}</span>
                        <ChevronRight size={16} className="text-[var(--accent-bronze)]" aria-hidden="true" />
                      </Link>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-4 space-y-4 border-t border-slate-200 pt-4">
                <div>
                  <p className="mb-2 text-xs font-semibold text-slate-600">Theme and weather</p>
                  <AtmosphereQuickStrip />
                </div>

                <Link
                  href={ROUTES.adminLogin}
                  onClick={() => closeDrawer()}
                  className="dhl-utility-bar flex min-h-[48px] items-center justify-between rounded-[12px] px-4 py-2.5 text-[14px] font-bold text-white no-underline shadow-xs transition active:scale-[0.99]"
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
