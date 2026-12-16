"use client";

import { useEffect, useRef } from "react";

export interface PortfolioNavSection {
  id: string;
  label: string;
}

interface PortfolioScrollSpyNavProps {
  sections: PortfolioNavSection[];
}

export function PortfolioScrollSpyNav({ sections }: PortfolioScrollSpyNavProps) {
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;

    const links = Array.from(nav.querySelectorAll<HTMLAnchorElement>("a[href^='#']"));
    const targetSections = sections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => el !== null);

    const supportsScrollTargetGroup =
      typeof CSS !== "undefined" && CSS.supports("scroll-target-group: auto");

    if (supportsScrollTargetGroup) {
      const syncAriaCurrent = () => {
        const currentLink = nav.querySelector("a:target-current");
        links.forEach((link) => {
          link.setAttribute("aria-current", link === currentLink ? "true" : "false");
        });
      };
      syncAriaCurrent();
      document.addEventListener("scrollend", syncAriaCurrent, { passive: true });
      return () => document.removeEventListener("scrollend", syncAriaCurrent);
    }

    // Fallback for browsers without CSS scroll-target-group
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            links.forEach((link) => {
              const isActive = link.getAttribute("href") === `#${id}`;
              link.classList.toggle("target-current", isActive);
              link.setAttribute("aria-current", String(isActive));
            });
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );

    targetSections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, [sections]);

  return (
    <nav
      ref={navRef}
      aria-label="Portfolio sections"
      className="portfolio-scrollspy no-print sticky top-24 hidden space-y-1 border-l border-[var(--border-stone)] pl-3 lg:block"
    >
      <p className="mb-3 font-mono-meta text-[11px] font-semibold tracking-widest text-[var(--accent-bronze)] uppercase">
        Dossier Index
      </p>
      {sections.map((sec) => (
        <a
          key={sec.id}
          href={`#${sec.id}`}
          className="block border-l-2 border-transparent py-1.5 pl-3 text-sm text-[var(--text-muted)] transition hover:text-[var(--text-ink)]"
        >
          {sec.label}
        </a>
      ))}
    </nav>
  );
}
