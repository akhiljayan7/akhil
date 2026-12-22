"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, Menu, X } from "lucide-react";

const NAV_LINKS = [
  { href: "/portfolio", label: "Portfolio" },
  { href: "/jobs", label: "Jobs" },
  { href: "/#contact", label: "Contact" },
];

const DRAWER_LINKS = [
  { href: "/", label: "Home" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/jobs", label: "Jobs" },
  { href: "/#contact", label: "Contact" },
];

const DRAWER_TRANSITION_MS = 460;

export function SiteHeader() {
  const pathname = usePathname() || "/";
  const [menuOpen, setMenuOpen] = useState(false);
  const [drawerVisible, setDrawerVisible] = useState(false);
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const closeTimerRef = useRef<number | null>(null);

  const isLinkActive = (href: string) => {
    if (href.includes("#")) return false;
    if (href === "/") return pathname === "/";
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

  return (
    <header className="no-print sticky top-0 z-40 border-b border-white/[0.08] bg-[#09090b]/90 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-[1200px] items-center justify-between gap-4 px-4 sm:px-6">
        <div className="flex min-w-0 items-center gap-6">
          <Link
            href="/"
            onClick={() => closeDrawer()}
            className="flex shrink-0 items-center gap-2.5 text-white no-underline"
          >
            <img
              src="/icon.svg?v=2"
              alt="Akhil T J"
              width={28}
              height={28}
              className="h-7 w-7 rounded-[7px]"
            />
            <span className="text-sm font-bold tracking-[-0.02em]">Akhil T J</span>
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((item) => {
              const active = isLinkActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`inline-flex h-8 items-center rounded-lg px-3 text-[13px] font-medium no-underline transition ${
                    active
                      ? "bg-white/10 font-semibold text-white"
                      : "text-zinc-400 hover:bg-white/[0.06] hover:text-white"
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
            href="/portfolio"
            className="inline-flex h-8 items-center rounded-full bg-[#d2ff00] px-3.5 text-xs font-semibold text-[#09090b] no-underline transition hover:bg-[#bef264]"
          >
            View portfolio
          </Link>

          <button
            type="button"
            onClick={() => openDrawer()}
            aria-expanded={menuOpen}
            aria-controls="site-menu-drawer"
            aria-label="Open menu"
            className="inline-flex h-8 items-center gap-1.5 rounded-full border border-white/15 bg-[#121215] px-3 text-xs font-semibold text-white transition hover:border-white/30 md:hidden"
          >
            <Menu size={14} aria-hidden="true" />
            <span>Menu</span>
          </button>
        </div>
      </div>

      {/* Minimal Mobile Drawer */}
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
          <div className="mobile-nav-panel flex h-full w-full flex-col border-l border-white/10 bg-[#121215] text-left text-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
              <h2 className="text-sm font-bold tracking-[-0.01em] text-white">Menu</h2>
              <button
                type="button"
                autoFocus
                onClick={() => closeDrawer()}
                aria-label="Close menu"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white"
              >
                <X size={16} aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile navigation" className="flex-1 overflow-y-auto px-4 py-4">
              <ul className="divide-y divide-white/[0.08]">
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
                          active ? "font-semibold text-[#d2ff00]" : "text-white"
                        }`}
                      >
                        <span>{item.label}</span>
                        <ChevronRight size={15} className="text-zinc-500" aria-hidden="true" />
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
