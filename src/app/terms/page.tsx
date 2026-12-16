import type { Metadata } from "next";
import Link from "next/link";
import { VERIFIED_PORTFOLIO } from "@/data/verified-profile";
import { ROUTES } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Terms of Use & Disclaimer",
  description:
    "Terms of use, official vacancy verification disclaimer, non-endorsement notice, and copyright terms for Akhil T J Digital Platform (akhiltj.in).",
};

export default function TermsAndDisclaimerPage() {
  return (
    <main className="mx-auto max-w-4xl px-5 py-10 sm:px-10 sm:py-14">
      <header className="colourful-card rounded-[16px] p-6 sm:p-8">
        <p className="text-xs font-medium tracking-[0.04em] text-[#6e6e6e] uppercase">
          Effective 2026 · akhiltj.in
        </p>
        <h1 className="gallery-display mt-2 text-[var(--text-ink)]">
          Terms of Use &amp; Disclaimer
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[var(--text-muted)]">
          By accessing <strong>akhiltj.in</strong>, you agree to the following terms governing the
          use of our personal portfolio, heritage careers directory, CV and letter preparation tools,
          and informational resources.
        </p>
      </header>

      <div className="mt-8 space-y-5">
        <section className="colourful-card rounded-[16px] p-6">
          <h2 className="font-editorial text-xl font-bold text-[var(--text-ink)]">
            1. Informational Careers Directory &amp; External Applications
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
            Opportunities published on{" "}
            <Link href={ROUTES.jobs} className="underline hover:text-black">
              akhiltj.in/careers/jobs
            </Link>{" "}
            are manually reviewed or submitted by organisations through our employer portal for
            informational discovery. While we take care to verify sources and deadlines at the time
            of publication, hiring institutions may amend deadlines, stipends, visa sponsorship, or
            eligibility criteria without prior notice. Always verify final terms directly on the
            official institution&apos;s recruitment page before applying.
          </p>
        </section>

        <section className="colourful-card rounded-[16px] p-6">
          <h2 className="font-editorial text-xl font-bold text-[var(--text-ink)]">
            2. No Recruitment Agency Relationship or Employment Guarantee
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
            <strong>akhiltj.in</strong> operates as an independent curated portfolio and career
            information platform, not a recruitment agency or employer of record for listed third-party
            institutions. Listing a vacancy or providing CV/letter guidance does not guarantee
            shortlisting, interviews, scholarships, or visa issuance.
          </p>
        </section>

        <section className="colourful-card rounded-[16px] p-6">
          <h2 className="font-editorial text-xl font-bold text-[var(--text-ink)]">
            3. CV &amp; Letter Builders Disclaimer
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
            The templates, academic formatting suggestions, and European/international application
            guides provided under{" "}
            <Link href={ROUTES.cvBuilder} className="underline hover:text-black">
              CV Builder
            </Link>
            ,{" "}
            <Link href={ROUTES.letterBuilder} className="underline hover:text-black">
              Letter Builder
            </Link>
            , and{" "}
            <Link href={ROUTES.resources} className="underline hover:text-black">
              Resources
            </Link>{" "}
            are offered for educational and personal career preparation only and do not constitute
            formal legal, immigration, or institutional admissions advice.
          </p>
        </section>

        <section className="colourful-card rounded-[16px] p-6">
          <h2 className="font-editorial text-xl font-bold text-[var(--text-ink)]">
            4. Intellectual Property &amp; Copyright Notice
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
            &copy; 2026 <strong>{VERIFIED_PORTFOLIO.fullName} (Akhil T J)</strong>. All rights
            reserved. Original editorial writing, portfolio case studies, bespoke platform visual
            assets, and directory curation on <strong>akhiltj.in</strong> may not be republished or
            bulk-scraped commercially without written permission. Third-party museum, university, and
            conservation body trademarks remain the property of their respective organisations. Ambient
            audio recordings are streamed from Wikimedia Commons under their respective Creative
            Commons / public domain licenses listed on the{" "}
            <Link href={ROUTES.disclosures} className="underline hover:text-black">
              Disclosures
            </Link>{" "}
            page.
          </p>
        </section>

        <section className="colourful-card rounded-[16px] p-6">
          <h2 className="font-editorial text-xl font-bold text-[var(--text-ink)]">
            5. Sponsored Content, Affiliates &amp; Contact
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
            Paid promotions, partner banners, affiliate links, and paid CV review options are
            clearly labelled and governed by our{" "}
            <Link href={ROUTES.disclosures} className="underline hover:text-black">
              Editorial &amp; Monetisation Disclosures
            </Link>
            . For takedown requests, institutional corrections, or general enquiries, email{" "}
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
