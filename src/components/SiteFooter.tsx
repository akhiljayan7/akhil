import Link from "next/link";
import { Mail } from "lucide-react";
import { PROFILE } from "@/data/profile";

export function SiteFooter({ lastUpdatedLabel }: { lastUpdatedLabel: string }) {
  return (
    <footer className="no-print mt-20 w-full">
      {/* Warm Golden Yellow Accent Studio Band */}
      <div className="bg-[#facc15] text-[#09090b]">
        <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 sm:py-12">
          <div className="grid gap-8 md:grid-cols-12 md:items-start">
            <div className="md:col-span-5">
              <p className="text-2xl font-bold tracking-[-0.03em] sm:text-lg">{PROFILE.shortName}</p>
              <p className="mt-2 max-w-xs text-base text-black/80 sm:mt-1.5 sm:text-sm sm:text-black/75">
                {PROFILE.headline} · {PROFILE.location}
              </p>
            </div>

            <nav aria-label="Footer" className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:col-span-7">
              <div>
                <h2 className="text-xs font-bold uppercase tracking-wider text-black/65 sm:text-[11px] sm:text-black/60">
                  Portfolio
                </h2>
                <ul className="mt-3 space-y-2 text-base font-semibold sm:mt-2.5 sm:space-y-1.5 sm:text-sm">
                  <li>
                    <Link href="/portfolio" className="no-underline hover:underline">
                      Overview
                    </Link>
                  </li>
                  <li>
                    <Link href="/portfolio#experience" className="no-underline hover:underline">
                      Experience
                    </Link>
                  </li>
                  <li>
                    <Link href="/portfolio#projects" className="no-underline hover:underline">
                      Projects
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <h2 className="text-xs font-bold uppercase tracking-wider text-black/65 sm:text-[11px] sm:text-black/60">
                  Jobs
                </h2>
                <ul className="mt-3 space-y-2 text-base font-semibold sm:mt-2.5 sm:space-y-1.5 sm:text-sm">
                  <li>
                    <Link href="/jobs" className="no-underline hover:underline">
                      Job boards
                    </Link>
                  </li>
                  <li>
                    <Link href="/#contact" className="no-underline hover:underline">
                      Contact
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <h2 className="text-xs font-bold uppercase tracking-wider text-black/65 sm:text-[11px] sm:text-black/60">
                  Connect
                </h2>
                <ul className="mt-3 space-y-2 text-base font-semibold sm:mt-2.5 sm:space-y-1.5 sm:text-sm">
                  <li>
                    <a
                      href={PROFILE.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="no-underline hover:underline"
                    >
                      LinkedIn
                    </a>
                  </li>
                  <li>
                    <a
                      href={PROFILE.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="no-underline hover:underline"
                    >
                      Instagram
                    </a>
                  </li>
                </ul>
              </div>
            </nav>
          </div>
        </div>
      </div>

      {/* Slim Dark Copyright Bar */}
      <div className="border-t border-white/10 bg-[#050507] text-sm text-zinc-400 sm:text-xs">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-3 px-4 py-5 sm:flex-row sm:items-center sm:justify-between sm:gap-2 sm:px-6 sm:py-4">
          <p className="font-medium text-zinc-300">
            &copy; 2026 {PROFILE.fullName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-1.5 text-zinc-300 no-underline hover:text-white"
            >
              <Mail size={12} aria-hidden="true" />
              <span>{PROFILE.email}</span>
            </a>
            <span>Updated {lastUpdatedLabel}</span>
            <Link href="/admin/login" className="text-zinc-400 no-underline hover:text-[#facc15]">
              Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
