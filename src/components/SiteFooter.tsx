import Link from "next/link";
import { Mail } from "lucide-react";
import { PROFILE } from "@/data/profile";

export function SiteFooter({ lastUpdatedLabel }: { lastUpdatedLabel: string }) {
  return (
    <footer className="no-print mt-20 w-full">
      {/* Bold Lime Accent Studio Band */}
      <div className="bg-[#d2ff00] text-[#09090b]">
        <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 sm:py-12">
          <div className="grid gap-8 md:grid-cols-12 md:items-start">
            <div className="md:col-span-5">
              <p className="text-lg font-bold tracking-[-0.03em]">{PROFILE.shortName}</p>
              <p className="mt-1.5 max-w-xs text-sm text-black/75">
                {PROFILE.headline} · {PROFILE.location}
              </p>
            </div>

            <nav aria-label="Footer" className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:col-span-7">
              <div>
                <h2 className="text-[11px] font-bold uppercase tracking-wider text-black/60">
                  Portfolio
                </h2>
                <ul className="mt-2.5 space-y-1.5 text-sm font-semibold">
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
                <h2 className="text-[11px] font-bold uppercase tracking-wider text-black/60">
                  Jobs
                </h2>
                <ul className="mt-2.5 space-y-1.5 text-sm font-semibold">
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
                <h2 className="text-[11px] font-bold uppercase tracking-wider text-black/60">
                  Connect
                </h2>
                <ul className="mt-2.5 space-y-1.5 text-sm font-semibold">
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
      <div className="border-t border-white/10 bg-[#050507] text-xs text-zinc-400">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-2 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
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
          </div>
        </div>
      </div>
    </footer>
  );
}
