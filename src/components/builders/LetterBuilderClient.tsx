"use client";

import { useEffect, useState } from "react";
import {
  countWords,
  formatLetterAsPlainText,
  LETTER_TEMPLATES,
  type LetterVariant,
} from "@/lib/builders/templates";
import type { LetterDocumentPayload } from "@/types/builder";
import { BuilderActionsBar } from "./BuilderActionsBar";
import { BuilderTabBar } from "./BuilderTabBar";

const LOCAL_LETTER_KEY = "akhiltj:letter_drafts:v1";

function cloneLetterPreset(variant: LetterVariant): LetterDocumentPayload {
  const tpl = LETTER_TEMPLATES.find((t) => t.variant === variant) ?? LETTER_TEMPLATES[0]!;
  return JSON.parse(JSON.stringify(tpl.preset)) as LetterDocumentPayload;
}

export function LetterBuilderClient() {
  const [variant, setVariant] = useState<LetterVariant>("cover_letter");
  const [drafts, setDrafts] = useState<Record<LetterVariant, LetterDocumentPayload>>({
    cover_letter: cloneLetterPreset("cover_letter"),
    motivation_letter: cloneLetterPreset("motivation_letter"),
    statement_of_purpose: cloneLetterPreset("statement_of_purpose"),
    application_email: cloneLetterPreset("application_email"),
  });

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(LOCAL_LETTER_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<Record<LetterVariant, LetterDocumentPayload>>;
        setDrafts((prev) => ({ ...prev, ...parsed }));
      }
    } catch {
      // Ignore
    }
  }, []);

  const currentMeta =
    LETTER_TEMPLATES.find((t) => t.variant === variant) ?? LETTER_TEMPLATES[0]!;
  const doc = drafts[variant];

  const bodyWordCount = countWords(
    [
      doc.openingParagraph,
      doc.motivationAndFitParagraph,
      doc.experienceAndResearchParagraph,
      doc.closingParagraph,
    ].join(" ")
  );

  const updateDoc = (patch: Partial<LetterDocumentPayload>) => {
    setDrafts((prev) => ({
      ...prev,
      [variant]: { ...prev[variant], ...patch },
    }));
  };

  const handleSaveDraft = async (): Promise<string> => {
    try {
      window.localStorage.setItem(LOCAL_LETTER_KEY, JSON.stringify(drafts));
    } catch {
      // Ignore
    }
    try {
      const res = await fetch("/api/builders/documents", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          builderKind: "letter",
          variant,
          title: `${currentMeta.shortLabel} — ${doc.institutionName}`,
          documentJson: doc,
        }),
      });
      if (res.ok) {
        return "Saved locally and synced to your cloud account.";
      }
    } catch {
      // Guest fallback
    }
    return "Draft saved in browser storage. Sign in under Saved Jobs & Alerts to sync to cloud.";
  };

  return (
    <div className="space-y-6">
      <div className="no-print space-y-2">
        <BuilderTabBar
          ariaLabel="Application Letter Templates"
          tabs={LETTER_TEMPLATES.map((t) => ({ id: t.variant, label: t.label }))}
          activeId={variant}
          onSelect={setVariant}
        />
        <p className="text-xs text-[var(--text-muted)]">
          <strong>Best for:</strong> {currentMeta.audience} ·{" "}
          <strong>Target length:</strong> {currentMeta.recommendedWords}
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
        {/* Left: Structured Letter Editor */}
        <section
          aria-labelledby={`tab-${variant}`}
          className="no-print space-y-4 rounded-xl border border-[var(--border-stone)] bg-[var(--bg-surface)] p-6 lg:col-span-5"
        >
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="lt-senderName" className="block text-xs font-semibold uppercase">
                Your Name
              </label>
              <input
                id="lt-senderName"
                type="text"
                value={doc.senderName}
                onChange={(e) => updateDoc({ senderName: e.target.value })}
                className="field-control mt-1"
              />
            </div>
            <div>
              <label htmlFor="lt-date" className="block text-xs font-semibold uppercase">
                Date
              </label>
              <input
                id="lt-date"
                type="text"
                value={doc.dateText}
                onChange={(e) => updateDoc({ dateText: e.target.value })}
                className="field-control mt-1"
              />
            </div>
            <div>
              <label htmlFor="lt-senderEmail" className="block text-xs font-semibold uppercase">
                Your Email
              </label>
              <input
                id="lt-senderEmail"
                type="email"
                value={doc.senderEmail}
                onChange={(e) => updateDoc({ senderEmail: e.target.value })}
                className="field-control mt-1"
              />
            </div>
            <div>
              <label htmlFor="lt-senderLocation" className="block text-xs font-semibold uppercase">
                Your City / Country
              </label>
              <input
                id="lt-senderLocation"
                type="text"
                value={doc.senderLocation}
                onChange={(e) => updateDoc({ senderLocation: e.target.value })}
                className="field-control mt-1"
              />
            </div>
          </div>

          <div className="grid gap-3 border-t border-[var(--border-stone)] pt-4 sm:grid-cols-2">
            <div>
              <label htmlFor="lt-recipient" className="block text-xs font-semibold uppercase">
                Recipient / Committee
              </label>
              <input
                id="lt-recipient"
                type="text"
                value={doc.recipientNameOrCommittee}
                onChange={(e) => updateDoc({ recipientNameOrCommittee: e.target.value })}
                className="field-control mt-1"
              />
            </div>
            <div>
              <label htmlFor="lt-inst" className="block text-xs font-semibold uppercase">
                Institution
              </label>
              <input
                id="lt-inst"
                type="text"
                value={doc.institutionName}
                onChange={(e) => updateDoc({ institutionName: e.target.value })}
                className="field-control mt-1"
              />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="lt-instAddr" className="block text-xs font-semibold uppercase">
                {variant === "application_email"
                  ? "Recipient Email Address"
                  : "Institution Address"}
              </label>
              <input
                id="lt-instAddr"
                type="text"
                value={doc.institutionAddress}
                onChange={(e) => updateDoc({ institutionAddress: e.target.value })}
                className="field-control mt-1"
              />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="lt-subject" className="block text-xs font-semibold uppercase">
                Subject / Reference Line
              </label>
              <input
                id="lt-subject"
                type="text"
                value={doc.subjectLine}
                onChange={(e) => updateDoc({ subjectLine: e.target.value })}
                className="field-control mt-1"
              />
            </div>
          </div>

          <div className="space-y-3 border-t border-[var(--border-stone)] pt-4">
            <div>
              <label htmlFor="lt-salutation" className="block text-xs font-semibold uppercase">
                Salutation
              </label>
              <input
                id="lt-salutation"
                type="text"
                value={doc.salutation}
                onChange={(e) => updateDoc({ salutation: e.target.value })}
                className="field-control mt-1"
              />
            </div>
            <div>
              <label htmlFor="lt-open" className="block text-xs font-semibold uppercase">
                Opening Paragraph
              </label>
              <textarea
                id="lt-open"
                rows={3}
                value={doc.openingParagraph}
                onChange={(e) => updateDoc({ openingParagraph: e.target.value })}
                className="field-control mt-1"
              />
            </div>
            <div>
              <label htmlFor="lt-fit" className="block text-xs font-semibold uppercase">
                Experience &amp; Alignment
              </label>
              <textarea
                id="lt-fit"
                rows={4}
                value={doc.motivationAndFitParagraph}
                onChange={(e) => updateDoc({ motivationAndFitParagraph: e.target.value })}
                className="field-control mt-1"
              />
            </div>
            <div>
              <label htmlFor="lt-res" className="block text-xs font-semibold uppercase">
                {variant === "statement_of_purpose"
                  ? "Research Methodology & Host Fit"
                  : variant === "application_email"
                    ? "Attachments & Summary"
                    : "Motivation & Institutional Fit"}
              </label>
              <textarea
                id="lt-res"
                rows={4}
                value={doc.experienceAndResearchParagraph}
                onChange={(e) => updateDoc({ experienceAndResearchParagraph: e.target.value })}
                className="field-control mt-1"
              />
            </div>
            <div>
              <label htmlFor="lt-close" className="block text-xs font-semibold uppercase">
                Closing Paragraph
              </label>
              <textarea
                id="lt-close"
                rows={2}
                value={doc.closingParagraph}
                onChange={(e) => updateDoc({ closingParagraph: e.target.value })}
                className="field-control mt-1"
              />
            </div>
            <div>
              <label htmlFor="lt-signoff" className="block text-xs font-semibold uppercase">
                Sign-off
              </label>
              <input
                id="lt-signoff"
                type="text"
                value={doc.signOff}
                onChange={(e) => updateDoc({ signOff: e.target.value })}
                className="field-control mt-1"
              />
            </div>
          </div>
        </section>

        {/* Right: Live Printable Preview */}
        <div className="space-y-4 lg:sticky lg:top-24 lg:col-span-7">
          <div className="no-print flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--border-stone)] bg-[var(--bg-stone)] px-4 py-3">
            <span className="font-mono-meta text-xs font-semibold text-[var(--text-ink)]">
              LIVE PREVIEW · {bodyWordCount} WORDS
            </span>
            <BuilderActionsBar
              getPlainText={() => formatLetterAsPlainText(variant, doc)}
              onSaveDraft={handleSaveDraft}
              onReset={() =>
                setDrafts((prev) => ({ ...prev, [variant]: cloneLetterPreset(variant) }))
              }
            />
          </div>

          <article
            id="builder-print-sheet"
            aria-label="Live Letter Preview"
            className="rounded-xl border border-[var(--border-strong)] bg-white p-8 text-sm leading-relaxed text-[#181b16] shadow-sm sm:p-12"
          >
            {variant === "application_email" ? (
              <div className="space-y-5">
                <div className="space-y-1.5 rounded-lg border border-[#ded7c9] bg-[#faf8f4] p-4 font-mono-meta text-xs">
                  <p>
                    <strong>To:</strong> {doc.institutionAddress || doc.institutionName}
                  </p>
                  <p>
                    <strong>From:</strong> {doc.senderName} &lt;{doc.senderEmail}&gt;
                  </p>
                  <p>
                    <strong>Subject:</strong> {doc.subjectLine}
                  </p>
                </div>
                <p>{doc.salutation}</p>
                <p>{doc.openingParagraph}</p>
                <p>{doc.motivationAndFitParagraph}</p>
                <p>{doc.experienceAndResearchParagraph}</p>
                <p>{doc.closingParagraph}</p>
                <div>
                  <p>{doc.signOff}</p>
                  <p className="mt-2 font-semibold">{doc.senderName}</p>
                  <p className="text-xs text-[#52574d]">
                    {doc.senderEmail} · {doc.senderPhone} · {doc.senderLocation}
                  </p>
                </div>
              </div>
            ) : (
              <div className="space-y-5">
                <header className="border-b border-[#ded7c9] pb-4">
                  <h2 className="font-editorial text-2xl font-bold">{doc.senderName}</h2>
                  <p className="text-xs text-[#52574d]">
                    {doc.senderLocation} · {doc.senderEmail} · {doc.senderPhone}
                  </p>
                </header>

                <p className="font-mono-meta text-xs text-[#52574d]">{doc.dateText}</p>

                <div className="text-xs leading-snug">
                  <p className="font-semibold">{doc.recipientNameOrCommittee}</p>
                  <p>{doc.institutionName}</p>
                  <p className="text-[#52574d]">{doc.institutionAddress}</p>
                </div>

                <p className="font-semibold text-[#1e3a2b]">Re: {doc.subjectLine}</p>

                <p>{doc.salutation}</p>
                <p>{doc.openingParagraph}</p>
                <p>{doc.motivationAndFitParagraph}</p>
                <p>{doc.experienceAndResearchParagraph}</p>
                <p>{doc.closingParagraph}</p>

                <div className="pt-2">
                  <p>{doc.signOff}</p>
                  <p className="font-editorial mt-4 text-lg font-bold">{doc.senderName}</p>
                </div>
              </div>
            )}
          </article>
        </div>
      </div>
    </div>
  );
}
