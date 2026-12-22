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
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-4 px-4 sm:px-6 md:h-14">
        <div className="flex min-w-0 items-center gap-6">
          <Link
            href="/"
            onClick={() => closeDrawer()}
            className="flex shrink-0 items-center gap-3 text-white no-underline md:gap-2.5"
          >
            <img
              src="/icon.svg?v=3"
              alt="Akhil T J"
              width={36}
              height={36}
              className="h-9 w-9 rounded-lg md:h-7 md:w-7 md:rounded-[7px]"
            />
            <span className="text-lg font-bold tracking-[-0.02em] md:text-sm">Akhil T J</span>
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
            className="hidden h-8 items-center rounded-full bg-[#facc15] px-3.5 text-xs font-semibold text-[#09090b] no-underline transition hover:bg-[#eab308] sm:inline-flex"
          >
            View portfolio
          </Link>

          <button
            type="button"
            onClick={() => openDrawer()}
            aria-expanded={menuOpen}
            aria-controls="site-menu-drawer"
            aria-label="Open menu"
            className="inline-flex h-11 items-center gap-2 rounded-full border border-white/20 bg-[#121215] px-4 text-sm font-semibold text-white transition hover:border-white/35 md:hidden"
          >
            <Menu size={18} aria-hidden="true" />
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
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <h2 className="text-base font-bold tracking-[-0.01em] text-white">Menu</h2>
              <button
                type="button"
                autoFocus
                onClick={() => closeDrawer()}
                aria-label="Close menu"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white"
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile navigation" className="flex-1 overflow-y-auto px-5 py-4">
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
                        className={`flex min-h-[56px] items-center justify-between px-2 py-3 text-xl font-medium no-underline transition hover:translate-x-1 ${
                          active ? "font-semibold text-[#facc15]" : "text-white"
                        }`}
                      >
                        <span>{item.label}</span>
                        <ChevronRight size={20} className="text-zinc-500" aria-hidden="true" />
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
