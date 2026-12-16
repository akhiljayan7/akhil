import type { Metadata } from "next";
import Link from "next/link";
import { KERALA_HERITAGE_TRACKS } from "@/lib/audio/kerala-heritage-tracks";
import { ROUTES } from "@/lib/routes";

export const metadata: Metadata = {
  title: { absolute: "Acknowledgements | Akhil T J" },
  description:
    "Credits for open-source icons, system typography, Wikimedia Commons audio recordings, and studio visuals used on Akhil T J's website.",
};

const IMAGE_CREDITS = [
  {
    title: "Conference portrait of Akhil T J",
    origin: "Personal photograph provided by Akhil T J from the 27th ICOM General Conference in Dubai.",
  },
  {
    title: "Rainforest walkway visual (Vazhachal Forest Museum)",
    origin:
      "AI-generated studio visual created during site development as a temporary illustration until replaced with the owner's photograph.",
  },
  {
    title: "Manuscript and pigment studio desk visual",
    origin:
      "AI-generated studio visual created during site development as a temporary illustration until replaced with the owner's photograph.",
  },
  {
    title: "Exhibition gallery hall visual",
    origin:
      "AI-generated studio visual created during site development as a temporary illustration until replaced with the owner's photograph.",
  },
  {
    title: "Courtyard rain architecture visual",
    origin:
      "AI-generated studio visual created during site development as a temporary illustration until replaced with the owner's photograph.",
  },
];

export default function AcknowledgementsPage() {
  return (
    <main className="mx-auto max-w-4xl px-5 py-10 text-left sm:px-10 sm:py-14">
      <header className="colourful-card max-w-[75ch] rounded-[16px] p-6 sm:p-8">
        <h1 className="gallery-display text-[var(--text-ink)]">Acknowledgements</h1>
        <p className="mt-3 text-base leading-relaxed text-[var(--text-muted)]">
          Credits for third-party software, icons, audio recordings, typography, and visual assets
          used across Akhil T J&apos;s website.
        </p>
      </header>

      <div className="mt-8 max-w-[75ch] space-y-6">
        <section className="colourful-card rounded-[16px] p-6">
          <h2 className="font-editorial text-xl font-bold text-[var(--text-ink)]">
            Icons and typography
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[var(--text-muted)]">
            <li>
              <strong>Interface icons:</strong> Lucide icon set (ISC open-source license), including
              navigation, search, bookmark, mail, and printable document icons.
            </li>
            <li>
              <strong>Brand emblem:</strong> Custom SVG emblem created for Akhil T J.
            </li>
            <li>
              <strong>Typography:</strong> Built-in operating system geometric sans-serif and
              editorial serif font stacks; no third-party font files are loaded.
            </li>
          </ul>
        </section>

        <section className="colourful-card rounded-[16px] p-6">
          <h2 className="font-editorial text-xl font-bold text-[var(--text-ink)]">
            Photographs and studio visuals
          </h2>
          <ul className="mt-3 space-y-3 text-sm leading-relaxed text-[var(--text-muted)]">
            {IMAGE_CREDITS.map((item) => (
              <li key={item.title} className="border-b border-black/[0.06] pb-2.5 last:border-none">
                <strong className="text-black">{item.title}:</strong> {item.origin}
              </li>
            ))}
          </ul>
        </section>

        <section className="colourful-card rounded-[16px] p-6">
          <h2 className="font-editorial text-xl font-bold text-[var(--text-ink)]">
            Kerala and Indian classical audio recordings
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
            The optional audio button at the bottom of public pages plays open-licensed and
            public-domain recordings hosted on Wikimedia Commons:
          </p>
          <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[var(--text-muted)]">
            {KERALA_HERITAGE_TRACKS.map((track) => (
              <li key={track.id} className="border-b border-black/[0.06] pb-2.5 last:border-none">
                <a
                  href={track.pageUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-black underline"
                >
                  {track.title} on Wikimedia Commons
                </a>{" "}
                by {track.attribution} ({track.license}).
              </li>
            ))}
          </ul>
        </section>

        <p className="text-xs text-[#64748b]">
          See also{" "}
          <Link href={ROUTES.disclosures} className="underline hover:text-black">
            Disclosures
          </Link>{" "}
          and{" "}
          <Link href={ROUTES.terms} className="underline hover:text-black">
            Terms and disclaimer
          </Link>
          .
        </p>
      </div>
    </main>
  );
}
