"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { VERIFIED_PORTFOLIO } from "@/data/verified-profile";
import { ROUTES } from "@/lib/routes";

const FOOTER_LINKS = [
  { href: ROUTES.home, label: "Home" },
  { href: ROUTES.portfolio, label: "Portfolio" },
  { href: ROUTES.careers, label: "Careers Hub" },
  { href: ROUTES.jobs, label: "Job Notifications" },
  { href: ROUTES.cvBuilder, label: "CV Builder" },
  { href: ROUTES.letterBuilder, label: "Letter Builder" },
  { href: ROUTES.resources, label: "Resources" },
  { href: ROUTES.employers, label: "Employers" },
  { href: ROUTES.disclosures, label: "Disclosures" },
  { href: ROUTES.adminLogin, label: "Admin" },
];

export function SiteFooter() {
  const pathname = usePathname() || "/";
  const isAdminRoute = pathname.startsWith("/admin");

  return (
    <footer className="site-footer no-print">
      <div className={isAdminRoute ? "mx-auto max-w-7xl" : "brochure-container"}>
        <div className="border-t-2 border-[var(--accent-bronze)] bg-[#2f3331] px-4 py-7 text-[#d2d6d3] sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="font-editorial text-sm font-bold text-white">
                {VERIFIED_PORTFOLIO.fullName} · akhiltj.in
              </p>
              <p className="mt-1 text-xs text-[#b9bfbb]">
                {VERIFIED_PORTFOLIO.location} ·{" "}
                <a
                  href={`mailto:${VERIFIED_PORTFOLIO.contact.email}`}
                  className="text-white underline hover:text-[#e5e8e6]"
                >
                  {VERIFIED_PORTFOLIO.contact.email}
                </a>
              </p>
            </div>

            <nav aria-label="Footer" className="flex flex-wrap gap-x-4 gap-y-2 text-xs">
              {FOOTER_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-[#e2e5e3] hover:text-white hover:underline"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="mt-5 flex flex-col justify-between gap-2 border-t border-[#474d4a] pt-4 text-[11px] text-[#aeb4b0] sm:flex-row sm:items-center">
            <p>© {new Date().getFullYear()} Akhil Thattaruparambil Jayan · Single-Domain Heritage Platform</p>
            <p>Sponsored notices &amp; affiliate resources are clearly disclosed.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
