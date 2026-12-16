"use client";

import { useEffect, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import {
  CV_TEMPLATES,
  type CvVariant,
  formatCvAsPlainText,
} from "@/lib/builders/templates";
import type { CvDocumentPayload } from "@/types/builder";
import { BuilderActionsBar } from "./BuilderActionsBar";
import { BuilderTabBar } from "./BuilderTabBar";

const LOCAL_DRAFTS_KEY = "akhiltj:cv_drafts:v1";

function clonePreset(variant: CvVariant): CvDocumentPayload {
  const tpl = CV_TEMPLATES.find((t) => t.variant === variant) ?? CV_TEMPLATES[0]!;
  return JSON.parse(JSON.stringify(tpl.preset)) as CvDocumentPayload;
}

export function CvBuilderClient() {
  const [variant, setVariant] = useState<CvVariant>("academic_cv");
  const [drafts, setDrafts] = useState<Record<CvVariant, CvDocumentPayload>>({
    academic_cv: clonePreset("academic_cv"),
    museum_cv: clonePreset("museum_cv"),
    conservation_cv: clonePreset("conservation_cv"),
    european_cv: clonePreset("european_cv"),
  });

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(LOCAL_DRAFTS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Record<string, unknown>;
        if (parsed && typeof parsed === "object") {
          setDrafts((prev) => {
            const next = { ...prev };
            for (const key of Object.keys(prev) as CvVariant[]) {
              const candidate = parsed[key] as Partial<CvDocumentPayload> | undefined;
              if (candidate && typeof candidate === "object") {
                next[key] = {
                  ...prev[key],
                  ...candidate,
                  education: Array.isArray(candidate.education) && candidate.education.length > 0
                    ? candidate.education
                    : prev[key].education,
                  experience: Array.isArray(candidate.experience) && candidate.experience.length > 0
                    ? candidate.experience
                    : prev[key].experience,
                };
              }
            }
            return next;
          });
        }
      }
    } catch {
      // Ignore corrupt storage entries
    }
  }, []);

  const currentMeta = CV_TEMPLATES.find((t) => t.variant === variant) ?? CV_TEMPLATES[0]!;
  const doc = drafts[variant];

  const updateDoc = (patch: Partial<CvDocumentPayload>) => {
    setDrafts((prev) => ({
      ...prev,
      [variant]: { ...prev[variant], ...patch },
    }));
  };

  const handleSaveDraft = async (): Promise<string> => {
    try {
      window.localStorage.setItem(LOCAL_DRAFTS_KEY, JSON.stringify(drafts));
    } catch {
      // Ignore
    }
    try {
      const res = await fetch("/api/builders/documents", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          builderKind: "cv",
          variant,
          title: `${currentMeta.shortLabel} — ${doc.fullName}`,
          documentJson: doc,
        }),
      });
      if (res.ok) {
        return "Saved locally and synced to your cloud account.";
      }
    } catch {
      // Offline / guest fallback
    }
    return "Draft saved in browser storage. Sign in under Saved Jobs & Alerts to sync to cloud.";
  };

  return (
    <div className="space-y-6">
      {/* Accessible Tab Switcher */}
      <div className="no-print space-y-2">
        <BuilderTabBar
          ariaLabel="CV Template Styles"
          tabs={CV_TEMPLATES.map((t) => ({ id: t.variant, label: t.label }))}
          activeId={variant}
          onSelect={setVariant}
        />
        <p className="text-xs text-[var(--text-muted)]">
          <strong>Best for:</strong> {currentMeta.audience}
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
        {/* Left: Structured Editable Form */}
        <section
          aria-labelledby={`tab-${variant}`}
          className="no-print space-y-6 rounded-xl border border-[var(--border-stone)] bg-[var(--bg-surface)] p-6 lg:col-span-5"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label htmlFor="cv-fullName" className="block text-xs font-semibold uppercase">
                Full Name
              </label>
              <input
                id="cv-fullName"
                type="text"
                value={doc.fullName}
                onChange={(e) => updateDoc({ fullName: e.target.value })}
                className="field-control mt-1"
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="cv-headline" className="block text-xs font-semibold uppercase">
                Professional Headline
              </label>
              <input
                id="cv-headline"
                type="text"
                value={doc.headline}
                onChange={(e) => updateDoc({ headline: e.target.value })}
                className="field-control mt-1"
              />
            </div>

            <div>
              <label htmlFor="cv-email" className="block text-xs font-semibold uppercase">
                Email
              </label>
              <input
                id="cv-email"
                type="email"
                value={doc.email}
                onChange={(e) => updateDoc({ email: e.target.value })}
                className="field-control mt-1"
              />
            </div>

            <div>
              <label htmlFor="cv-phone" className="block text-xs font-semibold uppercase">
                Phone
              </label>
              <input
                id="cv-phone"
                type="tel"
                value={doc.phone}
                onChange={(e) => updateDoc({ phone: e.target.value })}
                className="field-control mt-1"
              />
            </div>

            <div>
              <label htmlFor="cv-location" className="block text-xs font-semibold uppercase">
                Location
              </label>
              <input
                id="cv-location"
                type="text"
                value={doc.location}
                onChange={(e) => updateDoc({ location: e.target.value })}
                className="field-control mt-1"
              />
            </div>

            <div>
              <label htmlFor="cv-link" className="block text-xs font-semibold uppercase">
                Portfolio / LinkedIn
              </label>
              <input
                id="cv-link"
                type="url"
                value={doc.linkedinOrWebsite}
                onChange={(e) => updateDoc({ linkedinOrWebsite: e.target.value })}
                className="field-control mt-1"
              />
            </div>
          </div>

          <div>
            <label htmlFor="cv-summary" className="block text-xs font-semibold uppercase">
              Profile / Research Summary
            </label>
            <textarea
              id="cv-summary"
              rows={3}
              value={doc.summary}
              onChange={(e) => updateDoc({ summary: e.target.value })}
              className="field-control mt-1"
            />
          </div>

          {/* Education Repeater */}
          <div className="space-y-3 border-t border-[var(--border-stone)] pt-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xs font-semibold tracking-wider uppercase">Education</h2>
              <button
                type="button"
                onClick={() =>
                  updateDoc({
                    education: [
                      ...doc.education,
                      { degree: "", institution: "", period: "", details: "" },
                    ],
                  })
                }
                className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-forest)] hover:underline"
              >
                <Plus size={13} aria-hidden="true" />
                <span>Add Degree</span>
              </button>
            </div>
            {doc.education.map((edu, idx) => (
              <div
                key={`edu-${idx}`}
                className="space-y-2 rounded-lg border border-[var(--border-stone)] bg-[var(--bg-ivory)] p-3"
              >
                <div className="flex justify-between gap-2">
                  <input
                    aria-label={`Degree ${idx + 1}`}
                    placeholder="Degree"
                    value={edu.degree}
                    onChange={(e) => {
                      const next = [...doc.education];
                      next[idx] = { ...edu, degree: e.target.value };
                      updateDoc({ education: next });
                    }}
                    className="field-control"
                  />
                  {doc.education.length > 1 ? (
                    <button
                      type="button"
                      aria-label={`Remove education ${idx + 1}`}
                      onClick={() =>
                        updateDoc({
                          education: doc.education.filter((_, i) => i !== idx),
                        })
                      }
                      className="px-2 text-[#912018]"
                    >
                      <Trash2 size={14} aria-hidden="true" />
                    </button>
                  ) : null}
                </div>
                <div className="grid gap-2 sm:grid-cols-2">
                  <input
                    aria-label={`Institution ${idx + 1}`}
                    placeholder="Institution"
                    value={edu.institution}
                    onChange={(e) => {
                      const next = [...doc.education];
                      next[idx] = { ...edu, institution: e.target.value };
                      updateDoc({ education: next });
                    }}
                    className="field-control"
                  />
                  <input
                    aria-label={`Period ${idx + 1}`}
                    placeholder="2024 – 2026"
                    value={edu.period}
                    onChange={(e) => {
                      const next = [...doc.education];
                      next[idx] = { ...edu, period: e.target.value };
                      updateDoc({ education: next });
                    }}
                    className="field-control"
                  />
                </div>
                <textarea
                  aria-label={`Education details ${idx + 1}`}
                  rows={2}
                  placeholder="Thesis, grade, fieldwork..."
                  value={edu.details}
                  onChange={(e) => {
                    const next = [...doc.education];
                    next[idx] = { ...edu, details: e.target.value };
                    updateDoc({ education: next });
                  }}
                  className="field-control"
                />
              </div>
            ))}
          </div>

          {/* Experience Repeater */}
          <div className="space-y-3 border-t border-[var(--border-stone)] pt-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xs font-semibold tracking-wider uppercase">Experience</h2>
              <button
                type="button"
                onClick={() =>
                  updateDoc({
                    experience: [
                      ...doc.experience,
                      { role: "", organisation: "", period: "", details: "" },
                    ],
                  })
                }
                className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-forest)] hover:underline"
              >
                <Plus size={13} aria-hidden="true" />
                <span>Add Role</span>
              </button>
            </div>
            {doc.experience.map((exp, idx) => (
              <div
                key={`exp-${idx}`}
                className="space-y-2 rounded-lg border border-[var(--border-stone)] bg-[var(--bg-ivory)] p-3"
              >
                <div className="flex justify-between gap-2">
                  <input
                    aria-label={`Role ${idx + 1}`}
                    placeholder="Role Title"
                    value={exp.role}
                    onChange={(e) => {
                      const next = [...doc.experience];
                      next[idx] = { ...exp, role: e.target.value };
                      updateDoc({ experience: next });
                    }}
                    className="field-control"
                  />
                  {doc.experience.length > 1 ? (
                    <button
                      type="button"
                      aria-label={`Remove experience ${idx + 1}`}
                      onClick={() =>
                        updateDoc({
                          experience: doc.experience.filter((_, i) => i !== idx),
                        })
                      }
                      className="px-2 text-[#912018]"
                    >
                      <Trash2 size={14} aria-hidden="true" />
                    </button>
                  ) : null}
                </div>
                <div className="grid gap-2 sm:grid-cols-2">
                  <input
                    aria-label={`Organisation ${idx + 1}`}
                    placeholder="Museum / Institution"
                    value={exp.organisation}
                    onChange={(e) => {
                      const next = [...doc.experience];
                      next[idx] = { ...exp, organisation: e.target.value };
                      updateDoc({ experience: next });
                    }}
                    className="field-control"
                  />
                  <input
                    aria-label={`Dates ${idx + 1}`}
                    placeholder="Dates"
                    value={exp.period}
                    onChange={(e) => {
                      const next = [...doc.experience];
                      next[idx] = { ...exp, period: e.target.value };
                      updateDoc({ experience: next });
                    }}
                    className="field-control"
                  />
                </div>
                <textarea
                  aria-label={`Role responsibilities ${idx + 1}`}
                  rows={2}
                  placeholder="Key collections, conservation, or exhibition outcomes..."
                  value={exp.details}
                  onChange={(e) => {
                    const next = [...doc.experience];
                    next[idx] = { ...exp, details: e.target.value };
                    updateDoc({ experience: next });
                  }}
                  className="field-control"
                />
              </div>
            ))}
          </div>

          <div className="space-y-4 border-t border-[var(--border-stone)] pt-4">
            <div>
              <label htmlFor="cv-special" className="block text-xs font-semibold uppercase">
                {currentMeta.specialFieldLabel}
              </label>
              <textarea
                id="cv-special"
                rows={2}
                value={doc.conservationOrFieldwork}
                onChange={(e) => updateDoc({ conservationOrFieldwork: e.target.value })}
                className="field-control mt-1"
              />
            </div>

            <div>
              <label htmlFor="cv-pubs" className="block text-xs font-semibold uppercase">
                {currentMeta.publicationsFieldLabel}
              </label>
              <textarea
                id="cv-pubs"
                rows={2}
                value={doc.publicationsAndExhibitions}
                onChange={(e) => updateDoc({ publicationsAndExhibitions: e.target.value })}
                className="field-control mt-1"
              />
            </div>

            <div>
              <label htmlFor="cv-skills" className="block text-xs font-semibold uppercase">
                Skills &amp; Software
              </label>
              <textarea
                id="cv-skills"
                rows={2}
                value={doc.skills}
                onChange={(e) => updateDoc({ skills: e.target.value })}
                className="field-control mt-1"
              />
            </div>

            <div>
              <label htmlFor="cv-languages" className="block text-xs font-semibold uppercase">
                Languages (CEFR)
              </label>
              <input
                id="cv-languages"
                type="text"
                value={doc.languages}
                onChange={(e) => updateDoc({ languages: e.target.value })}
                className="field-control mt-1"
              />
            </div>

            <div>
              <label htmlFor="cv-refs" className="block text-xs font-semibold uppercase">
                References
              </label>
              <input
                id="cv-refs"
                type="text"
                value={doc.referencesNote}
                onChange={(e) => updateDoc({ referencesNote: e.target.value })}
                className="field-control mt-1"
              />
            </div>
          </div>
        </section>

        {/* Right: Live Printable A4 Preview */}
        <div className="space-y-4 lg:sticky lg:top-24 lg:col-span-7">
          <div className="no-print flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--border-stone)] bg-[var(--bg-stone)] px-4 py-3">
            <span className="font-mono-meta text-xs font-semibold text-[var(--text-ink)]">
              LIVE PREVIEW · {currentMeta.shortLabel.toUpperCase()}
            </span>
            <BuilderActionsBar
              getPlainText={() => formatCvAsPlainText(variant, doc)}
              onSaveDraft={handleSaveDraft}
              onReset={() =>
                setDrafts((prev) => ({ ...prev, [variant]: clonePreset(variant) }))
              }
            />
          </div>

          <article
            id="builder-print-sheet"
            aria-label="Live CV Document Preview"
            className="rounded-xl border border-[var(--border-strong)] bg-white p-8 text-[#181b16] shadow-sm sm:p-10"
          >
            {variant === "european_cv" ? (
              /* European Two-Column Structured Layout */
              <div className="grid gap-8 sm:grid-cols-12">
                <div className="space-y-5 border-b border-[#ded7c9] pb-5 sm:col-span-4 sm:border-r sm:border-b-0 sm:pr-5 sm:pb-0">
                  <div>
                    <p className="font-mono-meta text-[10px] tracking-widest text-[#8a6230] uppercase">
                      Curriculum Vitae
                    </p>
                    <h2 className="font-editorial mt-1 text-2xl font-bold">{doc.fullName}</h2>
                    <p className="mt-1 text-xs font-medium text-[#1e3a2b]">{doc.headline}</p>
                  </div>
                  <div className="space-y-1 text-xs text-[#52574d]">
                    <p>{doc.location}</p>
                    <p>{doc.email}</p>
                    <p>{doc.phone}</p>
                    {doc.linkedinOrWebsite ? <p className="break-all">{doc.linkedinOrWebsite}</p> : null}
                  </div>
                  <div>
                    <h3 className="text-[11px] font-bold tracking-wider text-[#8a6230] uppercase">
                      Languages
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed">{doc.languages}</p>
                  </div>
                  <div>
                    <h3 className="text-[11px] font-bold tracking-wider text-[#8a6230] uppercase">
                      Digital &amp; Skills
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed">{doc.skills}</p>
                  </div>
                </div>

                <div className="space-y-5 sm:col-span-8">
                  <div>
                    <h3 className="border-b border-[#ded7c9] pb-1 text-xs font-bold tracking-wider text-[#1e3a2b] uppercase">
                      Personal Statement
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#3a3e37]">{doc.summary}</p>
                  </div>
                  <div>
                    <h3 className="border-b border-[#ded7c9] pb-1 text-xs font-bold tracking-wider text-[#1e3a2b] uppercase">
                      Work Experience
                    </h3>
                    <div className="mt-2 space-y-3">
                      {doc.experience.map((exp, idx) => (
                        <div key={`prev-eu-exp-${idx}`} className="text-xs">
                          <div className="flex justify-between gap-2 font-semibold">
                            <span>{exp.role}</span>
                            <span className="font-mono-meta text-[11px] text-[#52574d]">
                              {exp.period}
                            </span>
                          </div>
                          <p className="text-[#1e3a2b]">{exp.organisation}</p>
                          <p className="mt-1 text-[#52574d]">{exp.details}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h3 className="border-b border-[#ded7c9] pb-1 text-xs font-bold tracking-wider text-[#1e3a2b] uppercase">
                      Education &amp; Training
                    </h3>
                    <div className="mt-2 space-y-3">
                      {doc.education.map((edu, idx) => (
                        <div key={`prev-eu-edu-${idx}`} className="text-xs">
                          <div className="flex justify-between gap-2 font-semibold">
                            <span>{edu.degree}</span>
                            <span className="font-mono-meta text-[11px] text-[#52574d]">
                              {edu.period}
                            </span>
                          </div>
                          <p className="text-[#1e3a2b]">{edu.institution}</p>
                          <p className="mt-1 text-[#52574d]">{edu.details}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h3 className="border-b border-[#ded7c9] pb-1 text-xs font-bold tracking-wider text-[#1e3a2b] uppercase">
                      {currentMeta.specialFieldLabel}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#3a3e37]">
                      {doc.conservationOrFieldwork}
                    </p>
                  </div>
                  <div>
                    <h3 className="border-b border-[#ded7c9] pb-1 text-xs font-bold tracking-wider text-[#1e3a2b] uppercase">
                      {currentMeta.publicationsFieldLabel}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#3a3e37]">
                      {doc.publicationsAndExhibitions}
                    </p>
                  </div>
                  <p className="border-t border-[#ded7c9] pt-3 text-[11px] text-[#52574d]">
                    {doc.referencesNote}
                  </p>
                </div>
              </div>
            ) : (
              /* Classic Editorial Archival Layout (Academic / Museum / Conservation) */
              <div className="space-y-5">
                <header className="border-b-2 border-[#1e3a2b] pb-4">
                  <h2 className="font-editorial text-3xl font-bold">{doc.fullName}</h2>
                  <p className="mt-1 text-sm font-medium text-[#1e3a2b]">{doc.headline}</p>
                  <p className="mt-2 text-xs text-[#52574d]">
                    {doc.location} · {doc.email} · {doc.phone}
                    {doc.linkedinOrWebsite ? ` · ${doc.linkedinOrWebsite}` : ""}
                  </p>
                </header>

                <div>
                  <h3 className="text-xs font-bold tracking-widest text-[#8a6230] uppercase">
                    Profile
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#333]">{doc.summary}</p>
                </div>

                <div>
                  <h3 className="text-xs font-bold tracking-widest text-[#8a6230] uppercase">
                    Education
                  </h3>
                  <div className="mt-2 space-y-2.5">
                    {doc.education.map((edu, idx) => (
                      <div key={`prev-edu-${idx}`} className="text-xs">
                        <div className="flex justify-between gap-2 font-semibold">
                          <span>
                            {edu.degree} — {edu.institution}
                          </span>
                          <span className="font-mono-meta text-[11px] text-[#52574d]">
                            {edu.period}
                          </span>
                        </div>
                        <p className="mt-0.5 text-[#52574d]">{edu.details}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-xs font-bold tracking-widest text-[#8a6230] uppercase">
                    Experience
                  </h3>
                  <div className="mt-2 space-y-2.5">
                    {doc.experience.map((exp, idx) => (
                      <div key={`prev-exp-${idx}`} className="text-xs">
                        <div className="flex justify-between gap-2 font-semibold">
                          <span>
                            {exp.role} · {exp.organisation}
                          </span>
                          <span className="font-mono-meta text-[11px] text-[#52574d]">
                            {exp.period}
                          </span>
                        </div>
                        <p className="mt-0.5 text-[#52574d]">{exp.details}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-xs font-bold tracking-widest text-[#8a6230] uppercase">
                    {currentMeta.specialFieldLabel}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#333]">
                    {doc.conservationOrFieldwork}
                  </p>
                </div>

                <div>
                  <h3 className="text-xs font-bold tracking-widest text-[#8a6230] uppercase">
                    {currentMeta.publicationsFieldLabel}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#333]">
                    {doc.publicationsAndExhibitions}
                  </p>
                </div>

                <div className="grid gap-4 border-t border-[#ded7c9] pt-4 sm:grid-cols-2">
                  <div>
                    <h3 className="text-xs font-bold tracking-widest text-[#8a6230] uppercase">
                      Skills &amp; Tools
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#333]">{doc.skills}</p>
                  </div>
                  <div>
                    <h3 className="text-xs font-bold tracking-widest text-[#8a6230] uppercase">
                      Languages
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#333]">{doc.languages}</p>
                  </div>
                </div>

                <p className="border-t border-[#ded7c9] pt-3 text-[11px] text-[#52574d]">
                  {doc.referencesNote}
                </p>
              </div>
            )}
          </article>
        </div>
      </div>
    </div>
  );
}
