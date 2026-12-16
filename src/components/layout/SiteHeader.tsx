"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { ROUTES } from "@/lib/routes";

const CAREERS_SUBMENU_LINKS = [
  { href: ROUTES.careers, label: "Careers Hub" },
  { href: ROUTES.jobs, label: "Vacancy Directory" },
  { href: ROUTES.careersAccount, label: "Saved Jobs & Alerts" },
  { href: ROUTES.cvBuilder, label: "CV Builder" },
  { href: ROUTES.letterBuilder, label: "Letter Builder" },
  { href: ROUTES.resources, label: "Career Resources" },
  { href: ROUTES.employers, label: "Employer Portal" },
];

export function SiteHeader() {
  const pathname = usePathname() || "/";
  const headerRef = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLUListElement>(null);
  const submenuRef = useRef<HTMLUListElement>(null);
  const dropdownItemRef = useRef<HTMLLIElement>(null);
  const dropdownTriggerRef = useRef<HTMLButtonElement>(null);

  const [isWide, setIsWide] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [submenuOpen, setSubmenuOpen] = useState(false);
  const menuOpenRef = useRef(false);
  const hoverPreviewRef = useRef(false);
  const lastCollapsedWidthRef = useRef(0);

  const isCareersActive = pathname.startsWith("/careers");

  // Close mobile popover or dropdown when route changes
  useEffect(() => {
    menuOpenRef.current = false;
    setMenuOpen(false);
    setSubmenuOpen(false);
    const menu = menuRef.current;
    if (menu && menu.hasAttribute("popover")) {
      try {
        if (menu.matches(":popover-open")) {
          menu.hidePopover();
        }
      } catch {
        // Fallback when Popover API is unavailable
      }
    }
    const submenu = submenuRef.current;
    if (submenu && submenu.hasAttribute("popover")) {
      try {
        if (submenu.matches(":popover-open")) {
          submenu.hidePopover();
        }
      } catch {
        // Ignore
      }
    }
  }, [pathname]);

  useEffect(() => {
    const header = headerRef.current;
    const inner = innerRef.current;
    const menu = menuRef.current;
    const submenu = submenuRef.current;
    const trigger = dropdownTriggerRef.current;
    if (!header || !inner || !menu || !submenu || !trigger) return;

    const supportsPopover =
      typeof HTMLElement !== "undefined" && Object.hasOwn(HTMLElement.prototype, "popover");

    const syncSubmenuPopoverPlacement = () => {
      if (typeof CSS !== "undefined" && CSS.supports("position-area", "block-end")) return;
      const tRect = trigger.getBoundingClientRect();
      const sRect = submenu.getBoundingClientRect();
      let top = tRect.bottom + 8;
      if (top + sRect.height > window.innerHeight && tRect.top - sRect.height - 8 > 0) {
        top = tRect.top - sRect.height - 8;
      }
      const left = Math.max(8, Math.min(tRect.left, window.innerWidth - sRect.width - 8));
      submenu.style.top = `${top}px`;
      submenu.style.left = `${left}px`;
    };

    const measureAndSyncLayout = () => {
      const currentWidth = header.getBoundingClientRect().width;
      const wasWide = header.classList.contains("is-wide");

      // Avoid layout thrash when collapsed unless header has grown
      if (!wasWide && lastCollapsedWidthRef.current > 0 && currentWidth <= lastCollapsedWidthRef.current) {
        return;
      }

      const menuWasOpen = supportsPopover
        ? menu.hasAttribute("popover") && menu.matches(":popover-open")
        : menuOpenRef.current;

      header.classList.add("is-measuring");
      header.classList.add("is-wide");
      menu.removeAttribute("popover");
      submenu.setAttribute("popover", "auto");
      submenu.hidden = false;

      const fitsInline = inner.scrollWidth <= inner.clientWidth + 1;

      if (fitsInline) {
        lastCollapsedWidthRef.current = 0;
        header.classList.add("is-wide");
        menu.removeAttribute("popover");
        menu.hidden = false;
        if (supportsPopover) {
          submenu.setAttribute("popover", "auto");
        } else {
          submenu.removeAttribute("popover");
        }
        submenu.hidden = false;
        trigger.setAttribute("aria-expanded", "false");
        setIsWide(true);
      } else {
        lastCollapsedWidthRef.current = currentWidth;
        header.classList.remove("is-wide");
        if (supportsPopover) {
          menu.setAttribute("popover", "auto");
          menu.hidden = false;
        } else {
          menu.removeAttribute("popover");
          menu.hidden = !menuWasOpen;
        }
        submenu.removeAttribute("popover");
        submenu.hidden = true;
        trigger.setAttribute("aria-expanded", "false");
        setIsWide(false);
        setSubmenuOpen(false);

        if (menuWasOpen && supportsPopover) {
          try {
            menu.showPopover();
          } catch {
            // Ignore if not visible
          }
        }
      }

      requestAnimationFrame(() => {
        header.classList.remove("is-measuring");
      });
    };

    measureAndSyncLayout();

    const observer = new ResizeObserver(() => {
      measureAndSyncLayout();
    });
    observer.observe(header);
    observer.observe(menu);

    const onMenuToggle = (event: Event) => {
      const toggleEvent = event as ToggleEvent;
      const open = toggleEvent.newState === "open";
      menuOpenRef.current = open;
      setMenuOpen(open);
    };

    const onSubmenuToggle = (event: Event) => {
      const toggleEvent = event as ToggleEvent;
      const open = toggleEvent.newState === "open";
      trigger.setAttribute("aria-expanded", String(open));
      setSubmenuOpen(open);
      if (open) {
        syncSubmenuPopoverPlacement();
      } else {
        hoverPreviewRef.current = false;
      }
    };

    menu.addEventListener("toggle", onMenuToggle);
    submenu.addEventListener("toggle", onSubmenuToggle);

    return () => {
      observer.disconnect();
      menu.removeEventListener("toggle", onMenuToggle);
      submenu.removeEventListener("toggle", onSubmenuToggle);
    };
  }, []);

  const handleSubmenuButtonClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const submenu = submenuRef.current;
    const trigger = dropdownTriggerRef.current;
    if (!submenu || !trigger) return;

    if (isWide) {
      if (hoverPreviewRef.current) {
        // Click while hover-previewed pins the popover open rather than closing it
        hoverPreviewRef.current = false;
        e.preventDefault();
        return;
      }
      if (!Object.hasOwn(HTMLElement.prototype, "popover")) {
        const next = !submenuOpen;
        submenu.hidden = !next;
        trigger.setAttribute("aria-expanded", String(next));
        setSubmenuOpen(next);
      }
    } else {
      e.preventDefault();
      const next = submenu.hidden;
      submenu.hidden = !next;
      trigger.setAttribute("aria-expanded", String(next));
      setSubmenuOpen(next);
    }
  };

  const handleMobileMenuClick = () => {
    const menu = menuRef.current;
    if (!menu) return;
    if (!Object.hasOwn(HTMLElement.prototype, "popover")) {
      const next = !menuOpenRef.current;
      menuOpenRef.current = next;
      menu.hidden = !next;
      setMenuOpen(next);
    }
  };

  return (
    <header ref={headerRef} className="site-header is-wide no-print">
      <div ref={innerRef} className="header-inner">
        <Link
          href={ROUTES.home}
          className="flex items-baseline gap-2.5 text-[var(--text-ink)] no-underline"
        >
          <span className="font-editorial text-xl font-bold tracking-tight">AKHIL TJ</span>
          <span className="hidden text-xs font-medium tracking-widest text-[var(--accent-bronze)] uppercase sm:inline">
            akhiltj.in
          </span>
        </Link>

        <nav className="site-nav" aria-label="Primary">
          <button
            className="menu-button"
            type="button"
            popoverTarget="site-menu"
            popoverTargetAction="toggle"
            aria-controls="site-menu"
            aria-expanded={menuOpen}
            onClick={handleMobileMenuClick}
          >
            {menuOpen ? <X size={16} aria-hidden="true" /> : <Menu size={16} aria-hidden="true" />}
            <span>Menu</span>
          </button>

          <ul
            ref={menuRef}
            id="site-menu"
            className="site-menu"
          >
            <li>
              <Link
                href={ROUTES.home}
                className="nav-link"
                aria-current={pathname === "/" ? "page" : undefined}
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                href={ROUTES.portfolio}
                className="nav-link"
                aria-current={pathname === "/portfolio" ? "page" : undefined}
              >
                Portfolio
              </Link>
            </li>
            <li
              ref={dropdownItemRef}
              className="nav-dropdown"
              onPointerEnter={(e) => {
                if (
                  isWide &&
                  e.pointerType !== "touch" &&
                  window.matchMedia("(hover: hover)").matches &&
                  submenuRef.current &&
                  Object.hasOwn(HTMLElement.prototype, "popover")
                ) {
                  try {
                    if (!submenuRef.current.matches(":popover-open")) {
                      hoverPreviewRef.current = true;
                      (
                        submenuRef.current as HTMLElement & {
                          showPopover: (opts?: { source?: HTMLElement }) => void;
                        }
                      ).showPopover({ source: dropdownTriggerRef.current ?? undefined });
                    }
                  } catch {
                    // Ignore unsupported source option
                  }
                }
              }}
              onPointerLeave={() => {
                if (isWide && hoverPreviewRef.current && submenuRef.current) {
                  try {
                    submenuRef.current.hidePopover();
                  } catch {
                    // Ignore
                  }
                  hoverPreviewRef.current = false;
                }
              }}
              onBlur={(e) => {
                if (
                  isWide &&
                  dropdownItemRef.current &&
                  e.relatedTarget instanceof Node &&
                  !dropdownItemRef.current.contains(e.relatedTarget) &&
                  submenuRef.current
                ) {
                  try {
                    if (submenuRef.current.matches(":popover-open")) {
                      submenuRef.current.hidePopover();
                    }
                  } catch {
                    // Ignore
                  }
                }
              }}
            >
              <button
                ref={dropdownTriggerRef}
                className="dropdown-trigger"
                type="button"
                aria-expanded={submenuOpen}
                aria-controls="careers-submenu"
                aria-current={isCareersActive ? "page" : undefined}
                popoverTarget={isWide ? "careers-submenu" : undefined}
                onClick={handleSubmenuButtonClick}
              >
                <span>Heritage Careers</span>
                <ChevronDown size={15} aria-hidden="true" />
              </button>
              <ul ref={submenuRef} id="careers-submenu" className="dropdown-list">
                {CAREERS_SUBMENU_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="nav-link"
                      aria-current={pathname === item.href ? "page" : undefined}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
            <li>
              <Link
                href={ROUTES.cvBuilder}
                className="nav-link"
                aria-current={pathname === ROUTES.cvBuilder ? "page" : undefined}
              >
                CV Builder
              </Link>
            </li>
            <li>
              <Link
                href={ROUTES.employers}
                className="nav-link"
                aria-current={pathname === ROUTES.employers ? "page" : undefined}
              >
                For Employers
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
