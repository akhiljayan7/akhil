import type { Metadata } from "next";
import Link from "next/link";
import { VERIFIED_PORTFOLIO } from "@/data/verified-profile";
import { ROUTES, SITE_URL } from "@/lib/routes";

export const metadata: Metadata = {
  title: { absolute: "Privacy policy | Akhil T J" },
  description:
    "How Akhil T J handles candidate job alerts, submitted job notices, browser CV tools, and contact correspondence.",
  alternates: {
    canonical: `${SITE_URL}${ROUTES.privacy}`,
  },
};

export default function PrivacyPolicyPage() {
  return (
    <main className="mx-auto max-w-4xl px-5 py-10 text-left sm:px-10 sm:py-14">
      <header className="colourful-card max-w-[75ch] rounded-[16px] p-6 sm:p-8">
        <p className="text-xs font-medium text-[#6e6e6e]">
          Effective 2026
        </p>
        <h1 className="gallery-display mt-2 text-[var(--text-ink)]">Privacy policy</h1>
        <p className="mt-3 text-base leading-relaxed text-[var(--text-muted)]">
          This Privacy policy explains how <strong>Akhil T J</strong> collects, uses, and protects
          information when you browse the portfolio, search heritage jobs, use the CV and letter
          tools, or submit a job listing.
        </p>
      </header>

      <div className="mt-8 max-w-[75ch] space-y-5">
        <section className="colourful-card rounded-[16px] p-6">
          <h2 className="font-editorial text-xl font-bold text-[var(--text-ink)]">
            1. Information we collect voluntarily
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
            You may browse the portfolio and job board without creating an account. Personal
            information is collected only when you provide it directly:
          </p>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-[var(--text-muted)]">
            <li>
              <strong>Job alerts:</strong> Your email address, optional discipline or country
              preferences, and saved jobs when you register under{" "}
              <Link href={ROUTES.careersAccount} className="underline hover:text-black">
                Job alerts
              </Link>
              .
            </li>
            <li>
              <strong>Job submissions:</strong> Organisation name, contact email, role details, and
              application links submitted on{" "}
              <Link href={ROUTES.employers} className="underline hover:text-black">
                Submit a job
              </Link>
              .
            </li>
            <li>
              <strong>Direct enquiries:</strong> Emails sent to{" "}
              <a href={`mailto:${VERIFIED_PORTFOLIO.contact.email}`} className="underline">
                {VERIFIED_PORTFOLIO.contact.email}
              </a>
              .
            </li>
          </ul>
        </section>

        <section className="colourful-card rounded-[16px] p-6">
          <h2 className="font-editorial text-xl font-bold text-[var(--text-ink)]">
            2. Browser-based CV and letter tools and saved jobs
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
            Drafts created in the{" "}
            <Link href={ROUTES.cvBuilder} className="underline hover:text-black">
              CV and letter tools
            </Link>{" "}
            and{" "}
            <Link href={ROUTES.letterBuilder} className="underline hover:text-black">
              Cover and motivation letter tools
            </Link>{" "}
            are processed directly in your browser so you can preview, copy, and export PDFs without
            uploading private resumes unless you sign in to sync saved drafts.
          </p>
        </section>

        <section className="colourful-card rounded-[16px] p-6">
          <h2 className="font-editorial text-xl font-bold text-[var(--text-ink)]">
            3. Session cookies and external links
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
            Essential session cookies keep signed-in candidate and administrator sessions secure.
            Job listings link to external institutional or job websites whose own privacy notices
            apply once you leave this site.
          </p>
        </section>

        <section className="colourful-card rounded-[16px] p-6">
          <h2 className="font-editorial text-xl font-bold text-[var(--text-ink)]">
            4. Data requests and contact
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
            Request access to, correction of, or deletion of your alert email or submitted record at
            any time by emailing{" "}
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
