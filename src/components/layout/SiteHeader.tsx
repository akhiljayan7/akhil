"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, Menu, Shield, X } from "lucide-react";
import { PUBLIC_FEATURE_FLAGS } from "@/lib/feature-flags";
import { ROUTES } from "@/lib/routes";
import { BrandMark } from "./BrandLogo";

const DESKTOP_LINKS = [
  { href: ROUTES.portfolio, label: "Portfolio" },
  { href: ROUTES.jobs, label: "Jobs" },
  { href: ROUTES.cvBuilder, label: "CV and letter tools" },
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
    <header className="site-header pointer-events-none no-print px-4 pt-4 sm:px-5 sm:pt-5">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-2.5 sm:gap-4">
        {/* Top-Left: ATJ Emblem + Visible Name & Headline across mobile and desktop */}
        <Link
          href={ROUTES.home}
          onClick={() => setMobileOpen(false)}
          className="frosted-pill pointer-events-auto flex min-w-0 items-center gap-2.5 rounded-[12px] p-1.5 pr-3 text-black no-underline sm:gap-3 sm:pr-4"
        >
          <BrandMark size={38} />
          <span className="min-w-0">
            <span className="block truncate text-[15px] leading-tight font-bold tracking-[-0.02em] text-black sm:text-[18px]">
              Akhil T J
            </span>
            <span className="block truncate text-[11px] leading-tight font-medium tracking-[-0.015em] text-black/65 sm:text-[13px]">
              Museologist and heritage professional
            </span>
          </span>
        </Link>

        {/* Top-Right: Desktop Nav Pill + Single Crisp DHL-style Mobile Menu Trigger */}
        <div className="pointer-events-auto relative shrink-0">
          <nav
            aria-label="Primary"
            className="frosted-pill flex items-center rounded-[10px] px-3 py-2 sm:px-4 sm:py-2.5"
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

            {/* Mobile Single Clean Menu Button (DHL pattern) */}
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label="Open navigation menu"
              className="inline-flex min-h-[28px] items-center gap-1.5 text-[14px] font-semibold tracking-[-0.02em] text-black md:hidden"
            >
              <Menu size={17} aria-hidden="true" />
              <span>Menu</span>
            </button>
          </nav>
        </div>
      </div>

      {/* DHL-Style Accessible Modal Navigation Drawer for Mobile */}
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
            <div className="flex items-center justify-between gap-3 border-b border-black/10 px-5 py-4">
              <div className="flex min-w-0 items-center gap-2.5">
                <BrandMark size={34} />
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold tracking-[-0.02em] text-black">
                    Akhil T J
                  </p>
                  <p className="truncate text-xs text-black/65">
                    Museologist and heritage professional
                  </p>
                </div>
              </div>

              <button
                type="button"
                autoFocus
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] border border-black/15 text-black hover:bg-black/[0.04]"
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
                          active ? "font-semibold text-[var(--accent-forest)]" : "text-black/85 hover:text-black"
                        }`}
                      >
                        <span>{item.label}</span>
                        <ChevronRight size={16} className="text-black/35" aria-hidden="true" />
                      </Link>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-4 border-t border-black/15 pt-4">
                <Link
                  href={ROUTES.adminLogin}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[48px] items-center justify-between rounded-[12px] border border-black/15 bg-black/[0.03] px-3.5 py-2.5 text-[14px] font-semibold text-black no-underline hover:bg-black/[0.06]"
                >
                  <span className="inline-flex items-center gap-2">
                    <Shield size={16} className="text-[var(--accent-forest)]" aria-hidden="true" />
                    <span>Administrator sign in</span>
                  </span>
                  <ChevronRight size={16} className="text-black/45" aria-hidden="true" />
                </Link>
              </div>
            </nav>
          </div>
        </div>
      </dialog>
    </header>
  );
}
