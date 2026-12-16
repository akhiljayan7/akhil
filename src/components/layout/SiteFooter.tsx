import Link from "next/link";
import { VERIFIED_PORTFOLIO } from "@/data/verified-profile";
import { ROUTES } from "@/lib/routes";

export function SiteFooter() {
  return (
    <footer className="site-footer no-print bg-[#151715] text-[#ebe6dc]">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-10">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-editorial text-2xl text-white">{VERIFIED_PORTFOLIO.fullName}</p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#b3aea4]">
              Personal curatorial archive, museum conservation dossier, and international heritage
              careers index published on a single domain at{" "}
              <span className="text-white">akhiltj.in</span>.
            </p>
            <p className="mt-5 text-xs text-[#9c978d]">
              {VERIFIED_PORTFOLIO.location} ·{" "}
              <a
                href={`mailto:${VERIFIED_PORTFOLIO.contact.email}`}
                className="text-[#ebe6dc] underline decoration-[#6d6960] underline-offset-4 hover:text-white"
              >
                {VERIFIED_PORTFOLIO.contact.email}
              </a>
            </p>
          </div>

          <div className="md:col-span-3 md:col-start-7">
            <p className="text-xs font-semibold tracking-widest text-[#9c978d] uppercase">
              Practice &amp; Tools
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href={ROUTES.home} className="hover:underline">
                  Home
                </Link>
              </li>
              <li>
                <Link href={ROUTES.portfolio} className="hover:underline">
                  Portfolio Monograph
                </Link>
              </li>
              <li>
                <Link href={ROUTES.jobs} className="hover:underline">
                  Job Notifications
                </Link>
              </li>
              <li>
                <Link href={ROUTES.cvBuilder} className="hover:underline">
                  CV Builder
                </Link>
              </li>
              <li>
                <Link href={ROUTES.letterBuilder} className="hover:underline">
                  Letter &amp; SoP Builder
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-semibold tracking-widest text-[#9c978d] uppercase">
              Institutions &amp; Governance
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href={ROUTES.careers} className="hover:underline">
                  Careers Hub
                </Link>
              </li>
              <li>
                <Link href={ROUTES.resources} className="hover:underline">
                  Career Resources
                </Link>
              </li>
              <li>
                <Link href={ROUTES.employers} className="hover:underline">
                  Submit a Vacancy
                </Link>
              </li>
              <li>
                <Link href={ROUTES.disclosures} className="hover:underline">
                  Editorial Disclosures
                </Link>
              </li>
              <li>
                <Link href={ROUTES.adminLogin} className="text-[#9c978d] hover:text-white hover:underline">
                  Admin Sign In
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-3 border-t border-[#2d302c] pt-6 text-xs text-[#8f8a80] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {VERIFIED_PORTFOLIO.fullName} · akhiltj.in</p>
          <p>Verified heritage opportunities only · No unauthorised scraping or invented vacancies.</p>
        </div>
      </div>
    </footer>
  );
}
