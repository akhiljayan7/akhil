import Link from "next/link";
import { Mail } from "lucide-react";
import { PROFILE } from "@/data/profile";

export function SiteFooter({ lastUpdatedLabel }: { lastUpdatedLabel: string }) {
  return (
    <footer className="no-print mt-20 w-full">
      {/* Bold Deep Emerald Heritage Band */}
      <div className="bg-[#14532d] text-[#faf7f2]">
        <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 sm:py-12">
          <div className="grid gap-8 md:grid-cols-12 md:items-start">
            <div className="md:col-span-5">
              <p className="text-2xl font-bold tracking-[-0.03em] text-[#faf7f2] sm:text-lg">
                {PROFILE.shortName}
              </p>
              <p className="mt-2 max-w-xs text-base text-[#e6ede8] sm:mt-1.5 sm:text-sm">
                {PROFILE.headline} · {PROFILE.location}
              </p>
            </div>

            <nav aria-label="Footer" className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:col-span-7">
              <div>
                <h2 className="text-xs font-bold uppercase tracking-wider text-[#e8d5a8] sm:text-[11px]">
                  Portfolio
                </h2>
                <ul className="mt-3 space-y-2 text-base font-semibold sm:mt-2.5 sm:space-y-1.5 sm:text-sm">
                  <li>
                    <Link href="/portfolio" className="no-underline hover:text-[#e8d5a8] hover:underline">
                      Overview
                    </Link>
                  </li>
                  <li>
                    <Link href="/portfolio#experience" className="no-underline hover:text-[#e8d5a8] hover:underline">
                      Experience
                    </Link>
                  </li>
                  <li>
                    <Link href="/portfolio#projects" className="no-underline hover:text-[#e8d5a8] hover:underline">
                      Projects
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <h2 className="text-xs font-bold uppercase tracking-wider text-[#e8d5a8] sm:text-[11px]">
                  Jobs
                </h2>
                <ul className="mt-3 space-y-2 text-base font-semibold sm:mt-2.5 sm:space-y-1.5 sm:text-sm">
                  <li>
                    <Link href="/jobs" className="no-underline hover:text-[#e8d5a8] hover:underline">
                      Job boards
                    </Link>
                  </li>
                  <li>
                    <Link href="/#contact" className="no-underline hover:text-[#e8d5a8] hover:underline">
                      Contact
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <h2 className="text-xs font-bold uppercase tracking-wider text-[#e8d5a8] sm:text-[11px]">
                  Connect
                </h2>
                <ul className="mt-3 space-y-2 text-base font-semibold sm:mt-2.5 sm:space-y-1.5 sm:text-sm">
                  <li>
                    <a
                      href={PROFILE.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="no-underline hover:text-[#e8d5a8] hover:underline"
                    >
                      LinkedIn
                    </a>
                  </li>
                  <li>
                    <a
                      href={PROFILE.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="no-underline hover:text-[#e8d5a8] hover:underline"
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

      {/* Slim Deep Spruce Copyright Bar */}
      <div className="border-t border-white/10 bg-[#0b2917] text-sm text-[#c7d6cc] sm:text-xs">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-3 px-4 py-5 sm:flex-row sm:items-center sm:justify-between sm:gap-2 sm:px-6 sm:py-4">
          <p className="font-medium text-[#faf7f2]">
            &copy; 2026 {PROFILE.fullName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-1.5 text-[#faf7f2] no-underline hover:text-[#e8d5a8]"
            >
              <Mail size={12} aria-hidden="true" />
              <span>{PROFILE.email}</span>
            </a>
            <span>Updated {lastUpdatedLabel}</span>
            <Link href="/admin/login" className="text-[#c7d6cc] no-underline hover:text-[#e8d5a8]">
              Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
