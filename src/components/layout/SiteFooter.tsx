import Link from "next/link";
import { VERIFIED_PORTFOLIO } from "@/data/verified-profile";
import { ROUTES } from "@/lib/routes";

export function SiteFooter() {
  return (
    <footer className="site-footer no-print border-t border-[var(--border-stone)] bg-[var(--bg-stone)]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <p className="font-editorial text-xl font-bold text-[var(--text-ink)]">
              {VERIFIED_PORTFOLIO.fullName}
            </p>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-[var(--text-muted)]">
              International digital platform at <strong>akhiltj.in</strong> uniting personal
              museology, conservation, and heritage research with curated museum and cultural
              heritage career opportunities worldwide.
            </p>
            <p className="mt-4 text-xs text-[var(--text-muted)]">
              {VERIFIED_PORTFOLIO.location} ·{" "}
              <a
                href={`mailto:${VERIFIED_PORTFOLIO.contact.email}`}
                className="underline decoration-[var(--accent-bronze)] underline-offset-4 hover:text-[var(--text-ink)]"
              >
                {VERIFIED_PORTFOLIO.contact.email}
              </a>
            </p>
          </div>

          <div>
            <h2 className="text-xs font-semibold tracking-widest text-[var(--accent-bronze)] uppercase">
              Platform
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href={ROUTES.home} className="text-[var(--text-ink)] hover:underline">
                  Home
                </Link>
              </li>
              <li>
                <Link href={ROUTES.portfolio} className="text-[var(--text-ink)] hover:underline">
                  Portfolio &amp; CV Dossier
                </Link>
              </li>
              <li>
                <Link href={ROUTES.careers} className="text-[var(--text-ink)] hover:underline">
                  Heritage Careers Hub
                </Link>
              </li>
              <li>
                <Link href={ROUTES.jobs} className="text-[var(--text-ink)] hover:underline">
                  Vacancy Directory
                </Link>
              </li>
              <li>
                <Link href={ROUTES.cvBuilder} className="text-[var(--text-ink)] hover:underline">
                  CV Builder
                </Link>
              </li>
              <li>
                <Link
                  href={ROUTES.letterBuilder}
                  className="text-[var(--text-ink)] hover:underline"
                >
                  Application Letter Builder
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold tracking-widest text-[var(--accent-bronze)] uppercase">
              Institutions &amp; Governance
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href={ROUTES.resources} className="text-[var(--text-ink)] hover:underline">
                  Career Resources
                </Link>
              </li>
              <li>
                <Link href={ROUTES.employers} className="text-[var(--text-ink)] hover:underline">
                  Employer Portal
                </Link>
              </li>
              <li>
                <Link href={ROUTES.disclosures} className="text-[var(--text-ink)] hover:underline">
                  Sponsored &amp; Affiliate Disclosures
                </Link>
              </li>
              <li>
                <Link href={ROUTES.adminLogin} className="text-[var(--text-muted)] hover:underline">
                  Administrator Sign In
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-3 border-t border-[var(--border-stone)] pt-6 text-xs text-[var(--text-muted)] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Akhil Thattaruparambil Jayan · akhiltj.in</p>
          <p>
            Sponsored listings, institutional partnerships, and affiliate recommendations are
            clearly labelled on all pages.
          </p>
        </div>
      </div>
    </footer>
  );
}
