import type { Metadata } from "next";
import Link from "next/link";
import { VERIFIED_PORTFOLIO } from "@/data/verified-profile";
import { KERALA_HERITAGE_TRACKS } from "@/lib/audio/kerala-heritage-tracks";
import { ROUTES } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Acknowledgements & Credits",
  description:
    "Academic, museum, research, architectural, Wikimedia Commons audio, visual media, and open-source software acknowledgements for akhiltj.in.",
};

export default function AcknowledgementsPage() {
  return (
    <main className="mx-auto max-w-4xl px-5 py-10 sm:px-10 sm:py-14">
      <header className="colourful-card rounded-[16px] p-6 sm:p-8">
        <p className="text-xs font-medium tracking-[0.04em] text-[#6e6e6e] uppercase">
          Attribution &amp; Gratitude · akhiltj.in
        </p>
        <h1 className="gallery-display mt-2 text-[var(--text-ink)]">
          Acknowledgements &amp; Credits
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[var(--text-muted)]">
          Heritage work is never built in isolation. <strong>akhiltj.in</strong> gratefully
          acknowledges the universities, museums, conservation institutes, mentors, field partners,
          archival recordists, designers, and open-source maintainers whose scholarship and shared
          knowledge sustain this platform.
        </p>
      </header>

      <div className="mt-8 space-y-5">
        <section className="colourful-card rounded-[16px] p-6">
          <h2 className="font-editorial text-xl font-bold text-[var(--text-ink)]">
            1. Academic, Museum &amp; Fieldwork Institutions
          </h2>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-[var(--text-muted)]">
            <li>
              <strong>Sree Sankaracharya University of Sanskrit, Kalady (Kerala):</strong> Department
              and faculty mentoring during the completed MA in Museology (6th position).
            </li>
            <li>
              <strong>International Council of Museums (ICOM):</strong> Professional community,
              ethical museology frameworks, and the 27th ICOM General Conference in Dubai (MEASA).
            </li>
            <li>
              <strong>Acharya Shanti Sagar Foundation (ASSF) &amp; Deccan College Post-Graduate &amp;
              Research Institute (Pune):</strong> Hands-on conservation and preservation fieldwork
              guidance across manuscripts and collections.
            </li>
            <li>
              <strong>PAMA Institute for the Advancement of Transdisciplinary Archaeological
              Sciences:</strong> Archaeological and interdisciplinary heritage research training.
            </li>
            <li>
              <strong>Kerala Forest Department — Vazhachal Forest Division &amp; Charpa Range:</strong>{" "}
              Institutional collaboration on ecological museum planning and the Detailed Project
              Report (DPR).
            </li>
          </ul>
        </section>

        <section className="colourful-card rounded-[16px] p-6">
          <h2 className="font-editorial text-xl font-bold text-[var(--text-ink)]">
            2. Design, Publishing &amp; Career Directory Inspirations
          </h2>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-[var(--text-muted)]">
            <li>
              <strong>Keralam — Museum of History and Heritage (Thiruvananthapuram):</strong>{" "}
              Editorial notice formatting inspiration for concise public cultural announcements.
            </li>
            <li>
              <strong>International Institutional Portals (including Deutsche Bank India):</strong>{" "}
              Inspiration for above-the-fold search accessibility, four-item quick tool bars, and
              explicit operational/transparency notices.
            </li>
            <li>
              <strong>International Museum &amp; Conservation Bodies:</strong> Referenced openly in{" "}
              <Link href={ROUTES.resources} className="underline hover:text-black">
                Career Resources
              </Link>{" "}
              (ICOM, IIC, ICOMOS, ICA, UNESCO World Heritage Centre).
            </li>
          </ul>
        </section>

        <section className="colourful-card rounded-[16px] p-6">
          <h2 className="font-editorial text-xl font-bold text-[var(--text-ink)]">
            3. Kerala &amp; Indian Traditional Music Credits (Wikimedia Commons)
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
            All six synced ambient tracks played through the site music disk are openly licensed
            or public-domain recordings hosted on Wikimedia Commons:
          </p>
          <ul className="mt-3 space-y-2 text-xs text-[#444]">
            {KERALA_HERITAGE_TRACKS.map((track) => (
              <li key={track.id} className="border-b border-black/[0.06] pb-1.5">
                <a
                  href={track.pageUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-black underline"
                >
                  {track.title}
                </a>{" "}
                — {track.attribution} ({track.license})
              </li>
            ))}
          </ul>
        </section>

        <section className="colourful-card rounded-[16px] p-6">
          <h2 className="font-editorial text-xl font-bold text-[var(--text-ink)]">
            4. Visual Assets, Portrait &amp; Platform Technology
          </h2>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-[var(--text-muted)]">
            <li>
              <strong>Verified Personal Photograph:</strong> Portrait of{" "}
              {VERIFIED_PORTFOLIO.fullName} ({VERIFIED_PORTFOLIO.shortName}) shown on the Profile
              Card and{" "}
              <Link href={ROUTES.portfolio} className="underline hover:text-black">
                Portfolio
              </Link>
              .
            </li>
            <li>
              <strong>Illustrative Editorial Scenes:</strong> Custom AI-generated visual plates
              (Vazhachal rainforest, palm-leaf conservation desk, museum gallery hall, Kerala
              courtyard) are clearly labelled as illustrative domain scenes.
            </li>
            <li>
              <strong>Open-Source Stack &amp; Hosting:</strong> Built with Next.js, React,
              TypeScript, Tailwind CSS, Lucide Icons, Vitest, Supabase PostgreSQL/Auth, GitHub, and
              Cloudflare Workers.
            </li>
          </ul>
        </section>
      </div>
    </main>
  );
}
