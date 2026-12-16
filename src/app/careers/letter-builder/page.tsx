import type { Metadata } from "next";
import Link from "next/link";
import { LetterBuilderClient } from "@/components/builders/LetterBuilderClient";
import { ROUTES } from "@/lib/routes";

export const metadata: Metadata = {
  title: { absolute: "Cover and motivation letter tools | Akhil T J" },
  description:
    "Draft cover letters, volunteer motivation letters (FSJ and BFD), statements of purpose, and application emails with live preview and PDF export.",
};

export default function LetterBuilderPage() {
  return (
    <main className="mx-auto max-w-[1440px] px-5 py-12 text-left sm:py-16">
      <div className="no-print page-title-box mb-10 flex flex-wrap items-end justify-between gap-6 rounded-[18px] border border-black/[0.08] p-6 shadow-xs sm:p-8">
        <div className="max-w-[70ch]">
          <h1 className="studio-statement text-black">Cover and motivation letter tools</h1>
          <p className="mt-3 text-base leading-relaxed text-[#334155]">
            Cover letters, volunteer motivation letters (FSJ and BFD), statements of purpose and application emails.
          </p>
        </div>
        <Link
          href={ROUTES.cvBuilder}
          className="colourful-card rounded-[10px] px-4 py-2.5 text-xs font-semibold text-black no-underline transition hover:border-black"
        >
          Open CV and letter tools
        </Link>
      </div>

      <LetterBuilderClient />
    </main>
  );
}
