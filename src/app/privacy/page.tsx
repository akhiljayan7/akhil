import type { Metadata } from "next";
import Link from "next/link";
import { VERIFIED_PORTFOLIO } from "@/data/verified-profile";
import { ROUTES } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How akhiltj.in handles personal data, candidate alert subscriptions, employer vacancy submissions, client-side CV tools, cookies, and Google AdSense disclosures.",
};

export default function PrivacyPolicyPage() {
  return (
    <main className="mx-auto max-w-4xl px-5 py-10 sm:px-10 sm:py-14">
      <header className="colourful-card rounded-[16px] p-6 sm:p-8">
        <p className="text-xs font-medium tracking-[0.04em] text-[#6e6e6e] uppercase">
          Effective 2026 · akhiltj.in
        </p>
        <h1 className="gallery-display mt-2 text-[var(--text-ink)]">Privacy Policy</h1>
        <p className="mt-3 text-base leading-relaxed text-[var(--text-muted)]">
          This Privacy Policy explains how <strong>akhiltj.in</strong>, operated by{" "}
          <strong>{VERIFIED_PORTFOLIO.fullName}</strong> (Akhil T J), collects, uses, and protects
          information when you browse the portfolio, search heritage opportunities, use the CV and
          application letter builders, or submit institutional opportunities.
        </p>
      </header>

      <div className="mt-8 space-y-5">
        <section className="colourful-card rounded-[16px] p-6">
          <h2 className="font-editorial text-xl font-bold text-[var(--text-ink)]">
            1. Information We Collect Voluntarily
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
            You may browse our portfolio and careers directory without creating an account. We only
            process personal information when you actively provide it, including:
          </p>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-[var(--text-muted)]">
            <li>
              <strong>Candidate Alert Accounts:</strong> Your email address, optional sector or
              country alert preferences, and saved vacancies when you register for job notifications
              under{" "}
              <Link href={ROUTES.careersAccount} className="underline hover:text-black">
                Saved Jobs &amp; Alerts
              </Link>
              .
            </li>
            <li>
              <strong>Employer Submissions:</strong> Institution name, contact email, role details,
              and official application links submitted through{" "}
              <Link href={ROUTES.employers} className="underline hover:text-black">
                For Employers
              </Link>{" "}
              for editorial moderation.
            </li>
            <li>
              <strong>Direct Enquiries:</strong> Email correspondence sent to{" "}
              <a href={`mailto:${VERIFIED_PORTFOLIO.contact.email}`} className="underline">
                {VERIFIED_PORTFOLIO.contact.email}
              </a>{" "}
              for museum collaborations, sponsored placements, or paid CV review inquiries.
            </li>
          </ul>
        </section>

        <section className="colourful-card rounded-[16px] p-6">
          <h2 className="font-editorial text-xl font-bold text-[var(--text-ink)]">
            2. Browser-Based CV Builder, Letter Builder &amp; Saved Jobs
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
            Drafts created in the{" "}
            <Link href={ROUTES.cvBuilder} className="underline hover:text-black">
              CV Builder
            </Link>{" "}
            and{" "}
            <Link href={ROUTES.letterBuilder} className="underline hover:text-black">
              Letter Builder
            </Link>{" "}
            are processed directly in your browser so you can preview, copy, and print/export to PDF
            without storing private resumes on our servers. Anonymous bookmarking of jobs relies on
            your browser&apos;s local storage unless you sign in to sync your saved list.
          </p>
        </section>

        <section className="colourful-card rounded-[16px] p-6">
          <h2 className="font-editorial text-xl font-bold text-[var(--text-ink)]">
            3. Cookies, Authentication &amp; Advertising (Google AdSense)
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
            Essential strictly necessary cookies and local tokens are used to maintain authenticated
            user sessions and security checks. When Google AdSense or authorised advertising widgets
            are enabled via site settings, third-party vendors including Google may use cookies or
            device identifiers to serve and measure advertisements in accordance with Google&apos;s
            advertising policies. Visitors can manage or opt out of personalised advertising via browser
            cookie controls or Google Ads Settings. Further monetisation details appear on our{" "}
            <Link href={ROUTES.disclosures} className="underline hover:text-black">
              Disclosures
            </Link>{" "}
            page.
          </p>
        </section>

        <section className="colourful-card rounded-[16px] p-6">
          <h2 className="font-editorial text-xl font-bold text-[var(--text-ink)]">
            4. Third-Party Institutional Links &amp; Data Security
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
            Job notices link directly to official university, museum, archive, and heritage
            institution application portals. Once you leave <strong>akhiltj.in</strong>, the external
            institution&apos;s own privacy notice governs your application data. Authenticated records
            and administrative actions are stored on PostgreSQL infrastructure protected by
            Row-Level Security (RLS) policies and encrypted HTTPS transport.
          </p>
        </section>

        <section className="colourful-card rounded-[16px] p-6">
          <h2 className="font-editorial text-xl font-bold text-[var(--text-ink)]">
            5. Your Rights &amp; Contact
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
            You may request access to, correction of, or deletion of your candidate alert email or
            submitted institutional record at any time by writing to{" "}
            <a
              href={`mailto:${VERIFIED_PORTFOLIO.contact.email}`}
              className="font-medium underline hover:text-black"
            >
              {VERIFIED_PORTFOLIO.contact.email}
            </a>
            . We also review updates promptly and never sell personal user lists to third-party
            brokers.
          </p>
        </section>
      </div>
    </main>
  );
}
