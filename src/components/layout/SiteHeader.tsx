"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronLeft,
  ChevronRight,
  Disc3,
  Menu,
  Shield,
  Shuffle,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { HERITAGE_SOUND_PRESETS } from "@/lib/audio/weather-sound-engine";
import { PUBLIC_FEATURE_FLAGS } from "@/lib/feature-flags";
import { ROUTES } from "@/lib/routes";
import { AtmosphereQuickStrip, useAtmosphere } from "./AtmosphericEffects";
import { BrandMark } from "./BrandLogo";

const DESKTOP_UTILITY_LINKS = [
  { href: ROUTES.resources, label: "Career resources" },
  { href: ROUTES.careersAccount, label: "Job alerts" },
  { href: ROUTES.disclosures, label: "Disclosures" },
];

const QUICK_ACCESS_LINKS = [
  { href: ROUTES.portfolio, label: "Portfolio" },
  { href: ROUTES.jobs, label: "Jobs" },
  { href: ROUTES.employers, label: "Submit a job" },
  { href: "/#contact", label: "Contact" },
];

const MENU_SECTION_GROUPS = [
  {
    heading: "Core & Careers",
    links: [
      { href: ROUTES.home, label: "Home" },
      { href: ROUTES.portfolio, label: "Portfolio" },
      { href: ROUTES.jobs, label: "Heritage jobs" },
      { href: ROUTES.employers, label: "Submit a job" },
      { href: ROUTES.cvBuilder, label: "CV builder" },
      { href: ROUTES.letterBuilder, label: "Cover & motivation letters" },
      { href: ROUTES.resources, label: "Career resources" },
      { href: ROUTES.careersAccount, label: "Saved jobs & alerts" },
      { href: "/#contact", label: "Contact" },
    ],
  },
  {
    heading: "Portfolio Sections",
    links: [
      { href: `${ROUTES.portfolio}#biography`, label: "Biography" },
      { href: `${ROUTES.portfolio}#education`, label: "Education & MA Museology" },
      { href: `${ROUTES.portfolio}#icom`, label: "ICOM membership" },
      { href: `${ROUTES.portfolio}#experience`, label: "Museum & conservation work" },
      { href: `${ROUTES.portfolio}#assf-manuscripts`, label: "ASSF manuscript conservation" },
      { href: `${ROUTES.portfolio}#vazhachal`, label: "Vazhachal Forest Museum" },
      { href: `${ROUTES.portfolio}#exhibitions`, label: "Exhibitions & outreach" },
      { href: `${ROUTES.portfolio}#publications`, label: "Publications & reports" },
      { href: `${ROUTES.portfolio}#photography`, label: "Photography" },
      { href: `${ROUTES.portfolio}#skills`, label: "Skills & languages" },
      { href: `${ROUTES.portfolio}#cv-download`, label: "Downloadable CV" },
    ],
  },
  {
    heading: "Information & Legal",
    links: [
      { href: ROUTES.disclosures, label: "Disclosures" },
      { href: ROUTES.privacy, label: "Privacy policy" },
      { href: ROUTES.terms, label: "Terms & disclaimer" },
      ...(PUBLIC_FEATURE_FLAGS.showAcknowledgementsNavLink
        ? [{ href: ROUTES.acknowledgements, label: "Acknowledgements" }]
        : []),
    ],
  },
];

const SOUND_CATEGORIES = Array.from(
  new Set(HERITAGE_SOUND_PRESETS.map((item) => item.category))
);

const DRAWER_TRANSITION_MS = 280;

export function SiteHeader() {
  const pathname = usePathname() || "/";
  const {
    soundPlaying,
    soundPresetId,
    activeSoundTitle,
    toggleSound,
    selectSoundPreset,
    nextSoundPreset,
    prevSoundPreset,
    shuffleSoundPreset,
  } = useAtmosphere();

  const [menuOpen, setMenuOpen] = useState(false);
  const [drawerVisible, setDrawerVisible] = useState(false);
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const closeTimerRef = useRef<number | null>(null);

  const isLinkActive = (href: string) => {
    if (href === "/#contact" || href.includes("#")) return false;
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

  return (
    <header className="site-header no-print sticky top-0 z-40 shadow-sm">
      {/* Row 1: Solid Brand Utility Bar */}
      <div className="dhl-utility-bar text-white">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-3 px-4 py-2 sm:px-5 sm:py-2.5">
          <Link
            href={ROUTES.home}
            onClick={() => closeDrawer()}
            className="flex min-w-0 items-center gap-2.5 text-white no-underline"
          >
            <BrandMark size={38} />
            <span className="min-w-0">
              <span className="block truncate text-[16px] leading-tight font-bold tracking-[-0.02em] text-white sm:text-[18px]">
                Akhil T J
              </span>
              <span className="block truncate text-[11px] leading-tight font-medium tracking-[-0.01em] text-white/90 sm:text-[12px]">
                Museologist and heritage professional
              </span>
            </span>
          </Link>

          <div className="flex shrink-0 items-center gap-2.5 sm:gap-4">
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

            <button
              type="button"
              onClick={() => openDrawer()}
              aria-expanded={menuOpen}
              aria-controls="site-menu-drawer"
              aria-label="Open menu with sections, sound, and weather"
              className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-[10px] bg-white px-3 py-1.5 text-[13px] font-bold text-black shadow-xs transition hover:bg-amber-100 active:scale-95"
            >
              <Menu size={16} aria-hidden="true" />
              <span>Menu</span>
            </button>
          </div>
        </div>
      </div>

      {/* Row 2: Colourful Gradient Quick-Access Bar (Mobile & Desktop: 4 Core Links Only) */}
      <div className="quick-nav-gradient text-white">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-2 px-3 py-1.5 sm:px-5 sm:py-2">
          <nav
            aria-label="Quick access"
            className="flex w-full flex-wrap items-center justify-between gap-1.5 sm:w-auto sm:justify-start sm:gap-3"
          >
            {QUICK_ACCESS_LINKS.map((item) => {
              const active = isLinkActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`inline-flex min-h-[34px] items-center rounded-full px-3 py-1 text-[13px] font-semibold whitespace-nowrap no-underline transition sm:px-4 sm:text-[14px] ${
                    active
                      ? "bg-white text-black shadow-xs"
                      : "bg-black/15 text-white hover:bg-white/25"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <span className="hidden text-xs font-medium text-white/90 md:inline">
            Open Menu for all sections, 50 sounds &amp; weather
          </span>
        </div>
      </div>

      {/* Unified Menu Tab Drawer: Sound (50 tracks), Weather, & All Website Sections */}
      <dialog
        ref={dialogRef}
        id="site-menu-drawer"
        data-state={drawerVisible ? "open" : "closed"}
        aria-label="Full website menu, sound player, and weather settings"
        onCancel={(event) => {
          event.preventDefault();
          closeDrawer();
        }}
        onClick={(event) => {
          if (event.target === dialogRef.current) {
            closeDrawer();
          }
        }}
        className="mobile-nav-dialog pointer-events-auto"
      >
        <div className="ml-auto flex h-full w-[min(25rem,92dvw)] justify-end">
          <div className="mobile-nav-panel flex h-full w-full flex-col bg-white text-left text-black shadow-2xl">
            <div className="dhl-utility-bar flex items-center justify-between gap-3 px-5 py-4 text-white">
              <div className="flex min-w-0 items-center gap-2.5">
                <BrandMark size={34} />
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold tracking-[-0.02em] text-white">
                    Akhil T J Menu
                  </p>
                  <p className="truncate text-xs text-white/90">
                    Sections, 50 sounds &amp; weather
                  </p>
                </div>
              </div>

              <button
                type="button"
                autoFocus
                onClick={() => closeDrawer()}
                aria-label="Close menu"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-white text-black transition active:scale-95"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 space-y-5 overflow-y-auto px-4 py-4">
              {/* Sound & 50 Music / Effects Box */}
              <section
                aria-label="Sound and music player"
                className="rounded-[16px] bg-gradient-to-br from-slate-900 via-indigo-950 to-teal-950 p-4 text-white shadow-sm"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex min-w-0 items-center gap-2">
                    <Disc3
                      size={18}
                      className={`shrink-0 text-amber-300 ${soundPlaying ? "vinyl-spinning" : ""}`}
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-bold tracking-wide text-amber-200">
                        50 Music &amp; Soundscapes
                      </p>
                      <p className="truncate text-xs text-white/85">{activeSoundTitle}</p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={toggleSound}
                    aria-pressed={soundPlaying}
                    className={`inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full px-3 text-xs font-bold transition ${
                      soundPlaying
                        ? "bg-amber-400 text-slate-950"
                        : "bg-white/15 text-white hover:bg-white/25"
                    }`}
                  >
                    {soundPlaying ? (
                      <>
                        <Volume2 size={14} aria-hidden="true" />
                        <span>On</span>
                      </>
                    ) : (
                      <>
                        <VolumeX size={14} aria-hidden="true" />
                        <span>Off</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="mt-3 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={prevSoundPreset}
                    aria-label="Previous sound track"
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10 text-white hover:bg-white/20"
                  >
                    <ChevronLeft size={15} aria-hidden="true" />
                  </button>

                  <select
                    aria-label="Select music or sound effect from 50 presets"
                    value={soundPresetId === null ? "auto" : String(soundPresetId)}
                    onChange={(event) => {
                      const val = event.target.value;
                      selectSoundPreset(val === "auto" ? null : Number.parseInt(val, 10));
                    }}
                    className="h-9 min-w-0 flex-1 rounded-lg border border-white/20 bg-slate-900/90 px-2.5 text-xs font-medium text-white focus:outline-none"
                  >
                    <option value="auto">Auto (match active weather)</option>
                    {SOUND_CATEGORIES.map((category) => (
                      <optgroup key={category} label={category}>
                        {HERITAGE_SOUND_PRESETS.filter((p) => p.category === category).map((p) => (
                          <option key={p.id} value={String(p.id)}>
                            {p.id}. {p.title}
                          </option>
                        ))}
                      </optgroup>
                    ))}
                  </select>

                  <button
                    type="button"
                    onClick={shuffleSoundPreset}
                    aria-label="Shuffle 50 sounds"
                    title="Shuffle 50 sounds"
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10 text-white hover:bg-white/20"
                  >
                    <Shuffle size={14} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={nextSoundPreset}
                    aria-label="Next sound track"
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10 text-white hover:bg-white/20"
                  >
                    <ChevronRight size={15} aria-hidden="true" />
                  </button>
                </div>
              </section>

              {/* Weather & Colour Theme Section */}
              <section aria-label="Weather and colour themes">
                <p className="mb-2 text-xs font-bold tracking-wide text-[var(--accent-bronze)]">
                  Weather &amp; Colour Theme
                </p>
                <AtmosphereQuickStrip />
              </section>

              {/* All Website Sections */}
              <nav aria-label="All website sections" className="space-y-4">
                {MENU_SECTION_GROUPS.map((group) => (
                  <div key={group.heading} className="border-t border-slate-200 pt-3">
                    <p className="mb-1.5 px-1 text-xs font-bold tracking-wide text-[var(--accent-forest)]">
                      {group.heading}
                    </p>
                    <ul className="divide-y divide-slate-100">
                      {group.links.map((item) => {
                        const active = isLinkActive(item.href);
                        return (
                          <li key={item.href}>
                            <Link
                              href={item.href}
                              onClick={() => closeDrawer()}
                              aria-current={active ? "page" : undefined}
                              className={`flex min-h-[42px] items-center justify-between px-2 py-2 text-[14px] font-medium no-underline transition hover:translate-x-1 ${
                                active
                                  ? "font-bold text-[var(--accent-forest)]"
                                  : "text-slate-800 hover:text-black"
                              }`}
                            >
                              <span>{item.label}</span>
                              <ChevronRight
                                size={15}
                                className="text-[var(--accent-bronze)]"
                                aria-hidden="true"
                              />
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ))}

                <div className="border-t border-slate-200 pt-3">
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
        </div>
      </dialog>
    </header>
  );
}
