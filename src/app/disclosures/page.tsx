import type { Metadata } from "next";
import Link from "next/link";
import { KERALA_HERITAGE_TRACKS } from "@/lib/audio/kerala-heritage-tracks";
import { PUBLIC_FEATURE_FLAGS } from "@/lib/feature-flags";
import { ROUTES, SITE_URL } from "@/lib/routes";

export const metadata: Metadata = {
  title: { absolute: "Disclosures | Akhil T J" },
  description:
    "Editorial standards, job listing sources, sponsorship disclosures, and site policies for Akhil T J (akhiltj.in).",
  alternates: {
    canonical: `${SITE_URL}${ROUTES.disclosures}`,
  },
};

export default function DisclosuresPage() {
  return (
    <main className="mx-auto max-w-4xl px-5 py-10 text-left sm:px-10 sm:py-14">
      <header className="colourful-card max-w-[75ch] rounded-[16px] p-6 sm:p-8">
        <h1 className="gallery-display text-[var(--text-ink)]">
          Editorial disclosures
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[var(--text-muted)]">
          This page sets out how editorial content, job listings, and optional commercial features
          are governed on Akhil T J&apos;s website.
        </p>
      </header>

      <div className="mt-8 max-w-[75ch] space-y-6">
        <section className="colourful-card rounded-[16px] p-6">
          <h2 className="font-editorial text-xl font-bold">
            1. Job listings and external links
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
            Job notices on{" "}
            <Link href={ROUTES.jobs} className="underline">
              Heritage jobs
            </Link>{" "}
            are added by the site owner or submitted via{" "}
            <Link href={ROUTES.employers} className="underline">
              Submit a job
            </Link>{" "}
            and reviewed before publication. External application links take candidates to the
            employer or third-party site responsible for the listing.
          </p>
        </section>

        <section className="colourful-card rounded-[16px] p-6">
          <h2 className="font-editorial text-xl font-bold">
            2. Advertising, sponsorship and commercial features
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
            Public advertising banners, sponsor panels, affiliate panels, and paid CV review boxes
            are currently turned off on public pages. If enabled in future, sponsored items and
            affiliate links will be labelled clearly on the relevant page.
          </p>
        </section>

        <section className="colourful-card rounded-[16px] p-6">
          <h2 className="text-xl font-semibold tracking-[-0.02em]">
            3. Free career tools and personal portfolio
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
            The portfolio page, heritage job listings, and the{" "}
            <Link href={ROUTES.cvBuilder} className="underline">
              CV and letter tools
            </Link>{" "}
            are free to read and use. Third-party assets and recordings are credited on{" "}
            <Link href="/acknowledgements" className="underline">
              Acknowledgements
            </Link>
            .
          </p>
        </section>

        {PUBLIC_FEATURE_FLAGS.showRawAudioCreditsOnDisclosures ? (
          <section className="colourful-card rounded-[16px] p-6">
            <h2 className="text-xl font-semibold tracking-[-0.02em]">
              6. Kerala and Indian traditional audio licensing
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#555]">
              The background music disk cycles through open-licensed and public-domain recordings from
              Wikimedia Commons:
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
        ) : null}
      </div>
    </main>
  );
}
