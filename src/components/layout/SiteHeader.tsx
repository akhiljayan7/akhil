"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, Menu, X } from "lucide-react";
import { ROUTES } from "@/lib/routes";
import { BrandMark } from "./BrandLogo";

const CORE_LINKS = [
  { href: ROUTES.portfolio, label: "Portfolio" },
  { href: ROUTES.jobs, label: "Jobs" },
  { href: "/#contact", label: "Contact" },
];

const DRAWER_LINKS = [
  { href: ROUTES.home, label: "Home" },
  { href: ROUTES.portfolio, label: "Portfolio" },
  { href: ROUTES.jobs, label: "Job listings" },
  { href: "/#contact", label: "Contact" },
];

const DRAWER_TRANSITION_MS = 480;

export function SiteHeader() {
  const pathname = usePathname() || "/";
  const [menuOpen, setMenuOpen] = useState(false);
  const [drawerVisible, setDrawerVisible] = useState(false);
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const closeTimerRef = useRef<number | null>(null);

  const isLinkActive = (href: string) => {
    if (href.includes("#")) return false;
    if (href === ROUTES.home) return pathname === "/";
    return pathname.startsWith(href);
  };

  const openDrawer = useCallback(() => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setMenuOpen(true);
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
    requestAnimationFrame(() => {
      requestAnimationFrame(() => setDrawerVisible(true));
    });
  }, []);

  const closeDrawer = useCallback(() => {
    setMenuOpen(false);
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

  if (pathname.startsWith("/admin")) {
    return null;
  }

  return (
    <header className="site-header no-print">
      <div className="mx-auto flex h-14 max-w-[1280px] items-center justify-between gap-4 px-4 sm:px-6">
        <div className="flex min-w-0 items-center gap-6">
          <Link
            href={ROUTES.home}
            onClick={() => closeDrawer()}
            className="flex shrink-0 items-center gap-2.5 text-[var(--text-ink)] no-underline"
          >
            <BrandMark size={30} />
            <span className="text-sm font-bold tracking-[-0.02em]">Akhil T J</span>
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
            {CORE_LINKS.map((item) => {
              const active = isLinkActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`inline-flex h-8 items-center rounded-lg px-3 text-[13px] font-medium no-underline transition ${
                    active
                      ? "bg-[var(--bg-stone)] font-semibold text-[var(--text-ink)]"
                      : "text-[var(--text-muted)] hover:bg-[var(--bg-stone)] hover:text-[var(--text-ink)]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <Link
            href={ROUTES.jobs}
            className="heritage-accent-pill inline-flex h-8 items-center rounded-full px-3.5 text-xs font-semibold no-underline transition hover:opacity-90"
          >
            Browse jobs
          </Link>

          <button
            type="button"
            onClick={() => openDrawer()}
            aria-expanded={menuOpen}
            aria-controls="site-menu-drawer"
            aria-label="Open menu"
            className="inline-flex h-8 items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 text-xs font-semibold text-[var(--text-ink)] transition hover:border-[var(--text-muted)] md:hidden"
          >
            <Menu size={14} aria-hidden="true" />
            <span>Menu</span>
          </button>
        </div>
      </div>

      {/* Minimal Mobile Navigation Drawer */}
      <dialog
        ref={dialogRef}
        id="site-menu-drawer"
        data-state={drawerVisible ? "open" : "closed"}
        aria-label="Menu"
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
        <div className="ml-auto flex h-full w-[min(20rem,86dvw)] justify-end">
          <div className="mobile-nav-panel flex h-full w-full flex-col border-l border-[var(--border-stone)] bg-[var(--bg-surface)] text-left text-[var(--text-ink)] shadow-2xl">
            <div className="flex items-center justify-between border-b border-[var(--border-stone)] px-5 py-3.5">
              <h2 className="text-sm font-bold tracking-[-0.01em] text-[var(--text-ink)]">Menu</h2>
              <button
                type="button"
                autoFocus
                onClick={() => closeDrawer()}
                aria-label="Close menu"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-stone)] bg-[var(--bg-stone)] text-[var(--text-ink)]"
              >
                <X size={16} aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile navigation" className="flex-1 overflow-y-auto px-4 py-4">
              <ul className="divide-y divide-[var(--border-stone)]">
                {DRAWER_LINKS.map((item, idx) => {
                  const active = isLinkActive(item.href);
                  return (
                    <li
                      key={item.href}
                      className="menu-stagger-item"
                      style={{ "--stagger-i": idx } as React.CSSProperties}
                    >
                      <Link
                        href={item.href}
                        onClick={() => closeDrawer()}
                        aria-current={active ? "page" : undefined}
                        className={`flex min-h-[48px] items-center justify-between px-2 py-2.5 text-[15px] font-medium no-underline transition hover:translate-x-1 ${
                          active
                            ? "font-semibold text-[var(--studio-accent)]"
                            : "text-[var(--text-ink)]"
                        }`}
                      >
                        <span>{item.label}</span>
                        <ChevronRight size={15} className="text-[var(--text-muted)]" aria-hidden="true" />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>
        </div>
      </dialog>
    </header>
  );
}
