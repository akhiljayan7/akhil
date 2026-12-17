"use client";

import { useEffect, useId, useRef } from "react";
import { Download, Printer, X } from "lucide-react";
import { VERIFIED_PORTFOLIO } from "@/data/verified-profile";

interface CvDossierModalProps {
  triggerLabel?: string;
  triggerClassName?: string;
}

export function CvDossierModal({
  triggerLabel = "Open and print or save CV",
  triggerClassName = "",
}: CvDossierModalProps) {
  const headingId = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    // Fallback light-dismiss for browsers without <dialog closedby="any">
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      const isOutside = (e: PointerEvent) => {
        const rect = dialog.getBoundingClientRect();
        return (
          e.clientX < rect.left ||
          e.clientX > rect.right ||
          e.clientY < rect.top ||
          e.clientY > rect.bottom
        );
      };

      const onPointerDown = (e: PointerEvent) => {
        pressedOutside = isOutside(e);
      };
      const onPointerUp = (e: PointerEvent) => {
        if (pressedOutside && isOutside(e)) {
          dialog.close();
        }
      };

      dialog.addEventListener("pointerdown", onPointerDown);
      dialog.addEventListener("pointerup", onPointerUp);
      return () => {
        dialog.removeEventListener("pointerdown", onPointerDown);
        dialog.removeEventListener("pointerup", onPointerUp);
      };
    }
  }, []);

  const openModal = () => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  };

  const closeModal = () => {
    dialogRef.current?.close();
  };

  return (
    <>
      <button
        type="button"
        onClick={openModal}
        className={
          triggerClassName ||
          "inline-flex items-center gap-2 rounded-md bg-[var(--accent-forest)] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[var(--accent-forest-hover)]"
        }
      >
        <Download size={16} aria-hidden="true" />
        <span>{triggerLabel}</span>
      </button>

      <dialog
        ref={dialogRef}
        className="editorial-dialog"
        aria-labelledby={headingId}
        {...({ closedby: "any" } as Record<string, string>)}
      >
        <div className="flex flex-col text-left">
          <header className="flex items-start justify-between gap-4 border-b border-[var(--border-stone)] bg-[var(--bg-stone)] px-6 py-5">
            <div>
              <p className="font-mono-meta text-xs text-[var(--accent-bronze)]">
                Curriculum vitae
              </p>
              <h2
                id={headingId}
                className="font-editorial mt-1 text-2xl font-bold text-[var(--text-ink)]"
              >
                Akhil T J
              </h2>
              <p className="mt-1 text-sm text-[var(--text-muted)]">
                Museologist and heritage professional
              </p>
            </div>
            <button
              type="button"
              onClick={closeModal}
              autoFocus
              aria-label="Close curriculum vitae dialog"
              className="rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] p-2 text-[var(--text-ink)] hover:border-[var(--accent-forest)]"
            >
              <X size={18} aria-hidden="true" />
            </button>
          </header>

          <div className="max-h-[65dvh] space-y-6 overflow-y-auto px-6 py-6 text-sm leading-relaxed">
            <section>
              <h3 className="text-xs font-semibold text-[var(--accent-bronze)]">
                Contact and identity
              </h3>
              <p className="mt-2 text-[var(--text-ink)]">
                {VERIFIED_PORTFOLIO.location}, {VERIFIED_PORTFOLIO.contact.email},{" "}
                {VERIFIED_PORTFOLIO.contact.phone}, {VERIFIED_PORTFOLIO.contact.instagramHandle}
              </p>
            </section>

            <section>
              <h3 className="text-xs font-semibold text-[var(--accent-bronze)]">
                Education
              </h3>
              <div className="mt-2 space-y-3">
                {VERIFIED_PORTFOLIO.education.map((edu) => (
                  <div key={edu.id} className="border-l-2 border-[var(--border-stone)] pl-3">
                    <div className="flex flex-wrap justify-between gap-2 font-semibold">
                      <span>
                        {edu.degree}, {edu.institution}
                      </span>
                      <span className="font-mono-meta text-xs text-[var(--text-muted)]">
                        {edu.period}
                      </span>
                    </div>
                    <p className="text-xs text-[var(--accent-forest)]">{edu.gradeOrRank}</p>
                    <p className="mt-1 text-[var(--text-muted)]">Thesis: {edu.thesisTitle}</p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h3 className="text-xs font-semibold text-[var(--accent-bronze)]">
                Museum, archaeological and conservation experience
              </h3>
              <div className="mt-2 space-y-3">
                {VERIFIED_PORTFOLIO.experience
                  .filter((e) => e.sector !== "technical_commercial")
                  .map((exp) => (
                    <div key={exp.id} className="border-l-2 border-[var(--border-stone)] pl-3">
                      <div className="flex flex-wrap justify-between gap-2 font-semibold">
                        <span>
                          {exp.role}, {exp.organisation}
                        </span>
                        <span className="font-mono-meta text-xs text-[var(--text-muted)]">
                          {exp.period}
                        </span>
                      </div>
                      <ul className="mt-1 list-disc pl-4 text-[var(--text-muted)]">
                        {exp.highlights.map((h) => (
                          <li key={h}>{h}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
              </div>
            </section>

            <section>
              <h3 className="text-xs font-semibold text-[var(--accent-bronze)]">
                Selected projects and exhibitions
              </h3>
              <ul className="mt-2 list-disc space-y-1 pl-4 text-[var(--text-muted)]">
                {VERIFIED_PORTFOLIO.projects.map((p) => (
                  <li key={p.id}>
                    <strong className="text-[var(--text-ink)]">{p.title}</strong> ({p.period}):{" "}
                    {p.summary}
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h3 className="text-xs font-semibold text-[var(--accent-bronze)]">
                Memberships, volunteering and languages
              </h3>
              <ul className="mt-2 list-disc space-y-1 pl-4 text-[var(--text-muted)]">
                {VERIFIED_PORTFOLIO.memberships.map((m) => (
                  <li key={m.id}>
                    <strong className="text-[var(--text-ink)]">{m.title}</strong> ({m.period}) —{" "}
                    {m.organisation}
                  </li>
                ))}
              </ul>
              <p className="mt-2 text-xs text-[var(--text-muted)]">
                <strong className="text-[var(--text-ink)]">Languages:</strong>{" "}
                {VERIFIED_PORTFOLIO.languages.map((l) => `${l.language} (${l.level})`).join(", ")}
              </p>
            </section>
          </div>

          <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-stone)] bg-[var(--bg-stone)] px-6 py-4">
            <button
              type="button"
              onClick={() => {
                closeModal();
                window.print();
              }}
              className="inline-flex items-center gap-2 rounded-md bg-[var(--accent-forest)] px-4 py-2 text-sm font-semibold text-white hover:bg-[var(--accent-forest-hover)]"
            >
              <Printer size={16} aria-hidden="true" />
              <span>Print or save portfolio as PDF</span>
            </button>
            <button
              type="button"
              onClick={closeModal}
              className="rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2 text-sm font-medium text-[var(--text-ink)] hover:border-[var(--accent-forest)]"
            >
              Close
            </button>
          </footer>
        </div>
      </dialog>
    </>
  );
}
