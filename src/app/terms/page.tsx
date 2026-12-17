import type { Metadata } from "next";
import Link from "next/link";
import { VERIFIED_PORTFOLIO } from "@/data/verified-profile";
import { ROUTES, SITE_URL } from "@/lib/routes";

export const metadata: Metadata = {
  title: { absolute: "Terms and disclaimer | Akhil T J" },
  description:
    "Terms of use, job directory disclaimer, career templates notice, and intellectual property terms for Akhil T J (akhiltj.in).",
  alternates: {
    canonical: `${SITE_URL}${ROUTES.terms}`,
  },
};

export default function TermsAndDisclaimerPage() {
  return (
    <main className="mx-auto max-w-4xl px-5 py-10 text-left sm:px-10 sm:py-14">
      <header className="colourful-card max-w-[75ch] rounded-[16px] p-6 sm:p-8">
        <p className="text-xs font-medium text-[#6e6e6e]">
          Effective 2026
        </p>
        <h1 className="gallery-display mt-2 text-[var(--text-ink)]">
          Terms and disclaimer
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[var(--text-muted)]">
          By accessing this website, you agree to the following terms governing the personal
          portfolio, heritage job board, CV and cover-letter tools, and career guides.
        </p>
      </header>

      <div className="mt-8 max-w-[75ch] space-y-5">
        <section className="colourful-card rounded-[16px] p-6">
          <h2 className="font-editorial text-xl font-bold text-[var(--text-ink)]">
            1. Informational job directory and external applications
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
            Listings published on{" "}
            <Link href={ROUTES.jobs} className="underline hover:text-black">
              Heritage jobs
            </Link>{" "}
            are provided for informational discovery. Institutions may change closing dates, stipends,
            eligibility, or application requirements without notice. Always check the final terms on
            the destination employer or institution website before applying.
          </p>
        </section>

        <section className="colourful-card rounded-[16px] p-6">
          <h2 className="font-editorial text-xl font-bold text-[var(--text-ink)]">
            2. No recruitment agency relationship or employment guarantee
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
            This website is a personal portfolio and career directory curated by{" "}
            <strong>Akhil T J</strong>. It is not a recruitment agency or employer of record for
            listed third-party organisations, and listing a role does not guarantee shortlisting,
            scholarships, or visas.
          </p>
        </section>

        <section className="colourful-card rounded-[16px] p-6">
          <h2 className="font-editorial text-xl font-bold text-[var(--text-ink)]">
            3. CV and letter tools disclaimer
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
            The templates under{" "}
            <Link href={ROUTES.cvBuilder} className="underline hover:text-black">
              CV and letter tools
            </Link>
            ,{" "}
            <Link href={ROUTES.letterBuilder} className="underline hover:text-black">
              Cover and motivation letter tools
            </Link>
            , and{" "}
            <Link href={ROUTES.resources} className="underline hover:text-black">
              Career resources
            </Link>{" "}
            are educational aids for preparing personal applications and do not constitute formal legal
            or immigration advice.
          </p>
        </section>

        <section className="colourful-card rounded-[16px] p-6">
          <h2 className="font-editorial text-xl font-bold text-[var(--text-ink)]">
            4. Intellectual property and acknowledgements
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
            &copy; 2026 <strong>Akhil T J</strong>. Original writing, curated portfolio records, and
            site software remain protected. Third-party icons, visual credits, and Wikimedia Commons
            audio files are listed on{" "}
            <Link href="/acknowledgements" className="underline hover:text-black">
              Acknowledgements
            </Link>
            .
          </p>
        </section>

        <section className="colourful-card rounded-[16px] p-6">
          <h2 className="font-editorial text-xl font-bold text-[var(--text-ink)]">
            5. Takedowns and contact
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
            For corrections, takedown requests, or institutional updates, email{" "}
            <a
              href={`mailto:${VERIFIED_PORTFOLIO.contact.email}`}
              className="font-medium underline hover:text-black"
            >
              {VERIFIED_PORTFOLIO.contact.email}
            </a>
            .
          </p>
        </section>
      </div>
    </main>
  );
}
