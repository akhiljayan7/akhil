"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, FileCheck2, Sparkles } from "lucide-react";
import { PUBLIC_FEATURE_FLAGS } from "@/lib/feature-flags";
import { ROUTES } from "@/lib/routes";

interface CvReviewAndPremiumPanelProps {
  paidReviewEnabled: boolean;
}

export function CvReviewAndPremiumPanel({
  paidReviewEnabled,
}: CvReviewAndPremiumPanelProps) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [serviceType, setServiceType] = useState<
    "cv_review" | "sop_review" | "premium_template_pack"
  >("cv_review");
  const [targetRole, setTargetRole] = useState("");
  const [notes, setNotes] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    setStatusMsg(null);
    try {
      const res = await fetch("/api/monetisation/service-inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          email,
          serviceType,
          targetRoleOrProgramme: targetRole,
          notes,
          honeypot,
        }),
      });
      const json = (await res.json()) as {
        ok: boolean;
        message?: string;
        referenceCode?: string;
      };
      setStatusMsg(
        json.ok
          ? `${json.message}${json.referenceCode ? ` (${json.referenceCode})` : ""}`
          : json.message || "Please verify your details."
      );
      if (json.ok) {
        setTargetRole("");
        setNotes("");
      }
    } catch {
      setStatusMsg("Network error sending inquiry.");
    } finally {
      setSubmitting(false);
    }
  };

  if (!PUBLIC_FEATURE_FLAGS.showAdsAndSponsors) {
    return null;
  }

  return (
    <section className="no-print mt-12 rounded-xl border border-[var(--border-stone)] bg-[var(--bg-stone)]/60 p-6 sm:p-8">
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-5">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-amber-border)] bg-[var(--accent-amber-bg)] px-3 py-1 text-xs font-semibold text-[var(--accent-bronze)]">
            <Sparkles size={13} aria-hidden="true" />
            <span>Optional Professional Services</span>
          </div>
          <h2 className="editorial-h2 font-bold text-[var(--text-ink)]">
            Premium CV Templates &amp; Editorial Review
          </h2>
          <p className="text-sm leading-relaxed text-[var(--text-muted)]">
            All 4 core CV formats above remain free to edit and export. For tailored editorial
            feedback on international museum applications, fellowships, or Statements of Purpose,
            request a paid review consultation below.
          </p>
          <ul className="space-y-2 text-xs text-[var(--text-ink)]">
            <li className="flex items-start gap-2">
              <FileCheck2 size={15} className="mt-0.5 shrink-0 text-[var(--accent-forest)]" aria-hidden="true" />
              <span>Line-by-line review for curatorial, conservation &amp; FSJ/BFD applications</span>
            </li>
            <li className="flex items-start gap-2">
              <FileCheck2 size={15} className="mt-0.5 shrink-0 text-[var(--accent-forest)]" aria-hidden="true" />
              <span>Admin-managed premium template unlocks &amp; review scheduling</span>
            </li>
          </ul>
          <p className="text-xs text-[var(--text-muted)]">
            Service availability:{" "}
            <strong>{paidReviewEnabled ? "Open for bookings" : "Waitlist / Inquiry mode"}</strong> ·{" "}
            <Link href={ROUTES.disclosures} className="underline">
              Disclosures
            </Link>
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="grid gap-3 rounded-xl border border-[var(--border-stone)] bg-[var(--bg-surface)] p-5 sm:grid-cols-2 lg:col-span-7"
        >
          <div className="visually-hidden" aria-hidden="true">
            <label htmlFor="rev-hp">Leave blank</label>
            <input
              id="rev-hp"
              tabIndex={-1}
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
            />
          </div>

          <div>
            <label htmlFor="rev-name" className="block text-xs font-semibold uppercase">
              Full Name
            </label>
            <input
              id="rev-name"
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="field-control mt-1"
            />
          </div>

          <div>
            <label htmlFor="rev-email" className="block text-xs font-semibold uppercase">
              Email
            </label>
            <input
              id="rev-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="field-control mt-1"
            />
          </div>

          <div>
            <label htmlFor="rev-type" className="block text-xs font-semibold uppercase">
              Service Interest
            </label>
            <select
              id="rev-type"
              value={serviceType}
              onChange={(e) =>
                setServiceType(
                  e.target.value as "cv_review" | "sop_review" | "premium_template_pack"
                )
              }
              className="field-control mt-1"
            >
              <option value="cv_review">Paid CV Critique &amp; Alignment</option>
              <option value="sop_review">Statement of Purpose / Motivation Review</option>
              <option value="premium_template_pack">Premium Heritage CV Templates</option>
            </select>
          </div>

          <div>
            <label htmlFor="rev-target" className="block text-xs font-semibold uppercase">
              Target Role or Programme
            </label>
            <input
              id="rev-target"
              type="text"
              required
              minLength={4}
              placeholder="e.g. Curatorial Fellowship, Berlin"
              value={targetRole}
              onChange={(e) => setTargetRole(e.target.value)}
              className="field-control mt-1"
            />
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="rev-notes" className="block text-xs font-semibold uppercase">
              Notes / Timeline
            </label>
            <textarea
              id="rev-notes"
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="field-control mt-1"
            />
          </div>

          {statusMsg ? (
            <p
              role="status"
              className="flex items-center gap-2 rounded bg-[#edf4ef] px-3 py-2 text-xs text-[var(--accent-forest)] sm:col-span-2"
            >
              <CheckCircle2 size={14} aria-hidden="true" />
              <span>{statusMsg}</span>
            </p>
          ) : null}

          <button
            type="submit"
            disabled={submitting}
            className="min-h-[44px] rounded-md bg-[var(--accent-forest)] px-5 py-2 text-xs font-semibold text-white hover:bg-[var(--accent-forest-hover)] sm:col-span-2"
          >
            {submitting ? "Sending Request..." : "Request CV Review / Premium Info"}
          </button>
        </form>
      </div>
    </section>
  );
}
