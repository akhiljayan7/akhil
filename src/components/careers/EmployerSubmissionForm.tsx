"use client";

import { useEffect, useRef, useState } from "react";
import { AlertCircle, CheckCircle2, Send } from "lucide-react";
import { HERITAGE_CAREER_CATEGORIES } from "@/data/career-categories";
import {
  employerSubmissionSchema,
  OPPORTUNITY_TYPES,
  WORKPLACE_OPTIONS,
} from "@/lib/careers/validation";
import { PUBLIC_FEATURE_FLAGS } from "@/lib/feature-flags";
import { doneTopLoading, notifyFeedback, startTopLoading } from "@/lib/feedback";

interface SubmissionResult {
  ok: boolean;
  persisted?: boolean;
  referenceCode?: string;
  message: string;
}

export function EmployerSubmissionForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const announcerRef = useRef<HTMLDivElement>(null);
  const announcedFieldsRef = useRef<WeakSet<Element>>(new WeakSet());
  const announceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [isRollingDeadline, setIsRollingDeadline] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [result, setResult] = useState<SubmissionResult | null>(null);

  // Sync :user-invalid and aria-invalid + single polite live region (Modern Web Guidance)
  useEffect(() => {
    const form = formRef.current;
    if (!form) return;

    const controls = form.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>(
      "input, select, textarea"
    );
    controls.forEach((el) => {
      if (!el.hasAttribute("aria-invalid")) {
        el.setAttribute("aria-invalid", "false");
      }
    });

    const linkError = (el: HTMLElement, shown: boolean) => {
      const errorId = el.dataset.error;
      if (!errorId) return;
      const ids = (el.getAttribute("aria-describedby") || "")
        .split(/\s+/)
        .filter((id) => id && id !== errorId);
      if (shown) ids.push(errorId);
      if (ids.length) el.setAttribute("aria-describedby", ids.join(" "));
      else el.removeAttribute("aria-describedby");
    };

    const announceError = (el: HTMLElement) => {
      const errorId = el.dataset.error;
      if (!errorId || !announcerRef.current) return;
      const errEl = document.getElementById(errorId);
      if (!errEl) return;
      if (announceTimerRef.current) clearTimeout(announceTimerRef.current);
      announcerRef.current.textContent = "";
      const text = errEl.textContent?.trim() ?? "";
      announceTimerRef.current = setTimeout(() => {
        if (announcerRef.current) {
          announcerRef.current.textContent = text;
        }
      }, 450);
    };

    const syncControl = (target: EventTarget | null, shouldAnnounce = false) => {
      if (!(target instanceof HTMLInputElement || target instanceof HTMLSelectElement || target instanceof HTMLTextAreaElement)) {
        return;
      }
      const isInvalid = target.matches(":user-invalid") || !target.validity.valid;
      if (target.matches(":user-invalid") || target.classList.contains("user-invalid-fallback")) {
        target.setAttribute("aria-invalid", isInvalid ? "true" : "false");
        linkError(target, isInvalid);
        if (isInvalid && shouldAnnounce && !announcedFieldsRef.current.has(target)) {
          announcedFieldsRef.current.add(target);
          announceError(target);
        }
        if (!isInvalid) {
          announcedFieldsRef.current.delete(target);
        }
      }
    };

    const onBlur = (e: FocusEvent) => {
      const target = e.target;
      if (
        target instanceof HTMLInputElement ||
        target instanceof HTMLSelectElement ||
        target instanceof HTMLTextAreaElement
      ) {
        if (!CSS.supports("selector(:user-invalid)")) {
          target.classList.toggle("user-invalid-fallback", !target.validity.valid);
        }
        syncControl(target, true);
      }
    };

    const onInput = (e: Event) => {
      const target = e.target;
      if (
        target instanceof HTMLInputElement ||
        target instanceof HTMLSelectElement ||
        target instanceof HTMLTextAreaElement
      ) {
        if (target.validity.valid) {
          target.classList.remove("user-invalid-fallback");
          target.setAttribute("aria-invalid", "false");
          linkError(target, false);
          announcedFieldsRef.current.delete(target);
        }
      }
    };

    form.addEventListener("blur", onBlur, true);
    form.addEventListener("input", onInput);
    return () => {
      form.removeEventListener("blur", onBlur, true);
      form.removeEventListener("input", onInput);
      if (announceTimerRef.current) clearTimeout(announceTimerRef.current);
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;
    setResult(null);

    const formData = new FormData(e.currentTarget);
    const payload = {
      organisationName: String(formData.get("organisationName") ?? ""),
      contactName: String(formData.get("contactName") ?? ""),
      contactEmail: String(formData.get("contactEmail") ?? ""),
      organisationWebsite: String(formData.get("organisationWebsite") ?? ""),
      title: String(formData.get("title") ?? ""),
      categorySlug: String(formData.get("categorySlug") ?? ""),
      opportunityType: String(formData.get("opportunityType") ?? "job"),
      workplaceType: String(formData.get("workplaceType") ?? "onsite"),
      country: String(formData.get("country") ?? ""),
      city: String(formData.get("city") ?? ""),
      salaryText: String(formData.get("salaryText") ?? ""),
      deadlineAt: isRollingDeadline ? "" : String(formData.get("deadlineAt") ?? ""),
      isRollingDeadline,
      officialApplyUrl: String(formData.get("officialApplyUrl") ?? ""),
      description: String(formData.get("description") ?? ""),
      wantsSponsoredUpgrade: formData.get("wantsSponsoredUpgrade") === "on",
      confirmationAuthentic: formData.get("confirmationAuthentic") === "on",
      websiteHoneypot: String(formData.get("websiteHoneypot") ?? ""),
    };

    const parsed = employerSubmissionSchema.safeParse(payload);
    if (!parsed.success) {
      const nextErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? "form");
        if (!nextErrors[key]) {
          nextErrors[key] = issue.message;
        }
      }
      setFieldErrors(nextErrors);
      notifyFeedback("Please check the highlighted required fields.", "error");

      const firstKey = Object.keys(nextErrors)[0];
      if (firstKey) {
        const el = formRef.current?.querySelector<HTMLElement>(`[name="${firstKey}"]`);
        el?.focus();
      }
      return;
    }

    setFieldErrors({});
    setSubmitting(true);
    startTopLoading();

    try {
      const response = await fetch("/api/employers/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const json = (await response.json()) as SubmissionResult & {
        errors?: Record<string, string>;
      };

      if (!response.ok) {
        if (json.errors) {
          setFieldErrors(json.errors);
        }
        const errMsg = json.message || "Please review the highlighted fields and try again.";
        setResult({
          ok: false,
          message: errMsg,
        });
        notifyFeedback(errMsg, "error");
      } else {
        setResult({
          ok: true,
          persisted: json.persisted,
          referenceCode: json.referenceCode,
          message: json.message,
        });
        notifyFeedback(json.message || "Job submitted successfully.", "success");
        formRef.current?.reset();
        setIsRollingDeadline(false);
      }
    } catch {
      const netErr = "Network error submitting listing. Please retry shortly.";
      setResult({
        ok: false,
        message: netErr,
      });
      notifyFeedback(netErr, "error");
    } finally {
      doneTopLoading();
      setSubmitting(false);
    }
  };

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      aria-labelledby="employer-submit-heading"
      className="rounded-xl border border-[var(--border-stone)] bg-[var(--bg-surface)] p-6 sm:p-8"
    >
      <div
        ref={announcerRef}
        aria-live="polite"
        className="visually-hidden"
      />

      <h2 id="employer-submit-heading" className="editorial-h2 font-bold text-[var(--text-ink)]">
        Submit a Verified Opportunity
      </h2>
      <p className="mt-2 text-sm text-[var(--text-muted)]">
        All listings undergo human review by an administrator before publication. Required fields
        are marked with <span aria-hidden="true">*</span>.
      </p>

      {result ? (
        <div
          role="status"
          className={`mt-6 flex items-start gap-3 rounded-lg border p-4 text-sm ${
            result.ok
              ? "border-[#b6cabd] bg-[#edf4ef] text-[var(--accent-forest)]"
              : "border-[#e4b4b0] bg-[#fef3f2] text-[#912018]"
          }`}
        >
          {result.ok ? (
            <CheckCircle2 size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
          ) : (
            <AlertCircle size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
          )}
          <div>
            <p className="font-semibold">{result.message}</p>
            {result.referenceCode ? (
              <p className="font-mono-meta mt-1 text-xs">Reference: {result.referenceCode}</p>
            ) : null}
          </div>
        </div>
      ) : null}

      {/* Accessible Honeypot (hidden from visual & assistive users) */}
      <div className="visually-hidden" aria-hidden="true">
        <label htmlFor="websiteHoneypot">Leave this field blank</label>
        <input
          id="websiteHoneypot"
          name="websiteHoneypot"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="organisationName" className="block text-sm font-semibold">
            Institution / Organisation Name <span aria-hidden="true">*</span>
          </label>
          <input
            id="organisationName"
            name="organisationName"
            type="text"
            required
            minLength={2}
            autoComplete="organization"
            aria-invalid={fieldErrors.organisationName ? "true" : "false"}
            data-error="err-organisationName"
            className="field-control mt-1.5"
          />
          <p id="err-organisationName" className="field-error-msg">
            {fieldErrors.organisationName || "Enter the museum, archive, or organisation name."}
          </p>
        </div>

        <div>
          <label htmlFor="organisationWebsite" className="block text-sm font-semibold">
            Institution Website
          </label>
          <span id="hint-organisationWebsite" className="block text-xs text-[var(--text-muted)]">
            Include https:// (e.g. https://museum.org)
          </span>
          <input
            id="organisationWebsite"
            name="organisationWebsite"
            type="url"
            autoComplete="url"
            spellCheck={false}
            aria-describedby="hint-organisationWebsite"
            aria-invalid={fieldErrors.organisationWebsite ? "true" : "false"}
            data-error="err-organisationWebsite"
            className="field-control mt-1"
          />
          <p id="err-organisationWebsite" className="field-error-msg">
            {fieldErrors.organisationWebsite || "Enter a valid website URL starting with https://."}
          </p>
        </div>

        <div>
          <label htmlFor="contactName" className="block text-sm font-semibold">
            Contact Person Name <span aria-hidden="true">*</span>
          </label>
          <input
            id="contactName"
            name="contactName"
            type="text"
            required
            autoComplete="name"
            aria-invalid={fieldErrors.contactName ? "true" : "false"}
            data-error="err-contactName"
            className="field-control mt-1.5"
          />
          <p id="err-contactName" className="field-error-msg">
            {fieldErrors.contactName || "Enter a contact person for moderation verification."}
          </p>
        </div>

        <div>
          <label htmlFor="contactEmail" className="block text-sm font-semibold">
            Official Contact Email <span aria-hidden="true">*</span>
          </label>
          <span id="hint-contactEmail" className="block text-xs text-[var(--text-muted)]">
            Format: hr@institution.org
          </span>
          <input
            id="contactEmail"
            name="contactEmail"
            type="email"
            required
            autoComplete="email"
            spellCheck={false}
            aria-describedby="hint-contactEmail"
            aria-invalid={fieldErrors.contactEmail ? "true" : "false"}
            data-error="err-contactEmail"
            className="field-control mt-1"
          />
          <p id="err-contactEmail" className="field-error-msg">
            {fieldErrors.contactEmail || "Enter a valid email address."}
          </p>
        </div>
      </div>

      <div className="mt-6 grid gap-5 border-t border-[var(--border-stone)] pt-6 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="title" className="block text-sm font-semibold">
            Vacancy or Opportunity Title <span aria-hidden="true">*</span>
          </label>
          <input
            id="title"
            name="title"
            type="text"
            required
            minLength={4}
            aria-invalid={fieldErrors.title ? "true" : "false"}
            data-error="err-title"
            className="field-control mt-1.5"
          />
          <p id="err-title" className="field-error-msg">
            {fieldErrors.title || "Enter the official role or programme title."}
          </p>
        </div>

        <div>
          <label htmlFor="categorySlug" className="block text-sm font-semibold">
            Primary Sector <span aria-hidden="true">*</span>
          </label>
          <select
            id="categorySlug"
            name="categorySlug"
            required
            defaultValue="museums"
            aria-invalid={fieldErrors.categorySlug ? "true" : "false"}
            data-error="err-categorySlug"
            className="field-control mt-1.5"
          >
            {HERITAGE_CAREER_CATEGORIES.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.name}
              </option>
            ))}
          </select>
          <p id="err-categorySlug" className="field-error-msg">
            {fieldErrors.categorySlug || "Select a primary career sector."}
          </p>
        </div>

        <div>
          <label htmlFor="opportunityType" className="block text-sm font-semibold">
            Opportunity Type <span aria-hidden="true">*</span>
          </label>
          <select
            id="opportunityType"
            name="opportunityType"
            required
            defaultValue="job"
            aria-invalid={fieldErrors.opportunityType ? "true" : "false"}
            className="field-control mt-1.5"
          >
            {OPPORTUNITY_TYPES.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <fieldset className="sm:col-span-2">
          <legend className="text-sm font-semibold">
            Workplace Arrangement <span aria-hidden="true">*</span>
          </legend>
          <div className="mt-2 flex flex-wrap gap-3">
            {WORKPLACE_OPTIONS.map((opt, idx) => (
              <label
                key={opt.value}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-md border border-[var(--border-stone)] px-4 py-2 text-sm font-medium"
              >
                <input
                  type="radio"
                  name="workplaceType"
                  value={opt.value}
                  defaultChecked={idx === 0}
                  className="accent-[var(--accent-forest)]"
                />
                <span>{opt.label}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <div>
          <label htmlFor="country" className="block text-sm font-semibold">
            Country <span aria-hidden="true">*</span>
          </label>
          <input
            id="country"
            name="country"
            type="text"
            required
            autoComplete="country-name"
            aria-invalid={fieldErrors.country ? "true" : "false"}
            data-error="err-country"
            className="field-control mt-1.5"
          />
          <p id="err-country" className="field-error-msg">
            {fieldErrors.country || "Enter the host country."}
          </p>
        </div>

        <div>
          <label htmlFor="city" className="block text-sm font-semibold">
            City / Region
          </label>
          <input id="city" name="city" type="text" className="field-control mt-1.5" />
        </div>

        <div>
          <label htmlFor="salaryText" className="block text-sm font-semibold">
            Salary, Stipend or Funding Details
          </label>
          <span id="hint-salaryText" className="block text-xs text-[var(--text-muted)]">
            Leave blank if not publicly disclosed; e.g. EUR 42,000/yr or EUR 450/mo FSJ allowance
          </span>
          <input
            id="salaryText"
            name="salaryText"
            type="text"
            aria-describedby="hint-salaryText"
            className="field-control mt-1"
          />
        </div>

        <div>
          <label htmlFor="deadlineAt" className="block text-sm font-semibold">
            Application Deadline
          </label>
          <input
            id="deadlineAt"
            name="deadlineAt"
            type="date"
            disabled={isRollingDeadline}
            required={!isRollingDeadline}
            aria-invalid={fieldErrors.deadlineAt ? "true" : "false"}
            data-error="err-deadlineAt"
            className="field-control mt-1.5 disabled:opacity-50"
          />
          <label className="mt-2 inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-[var(--text-ink)]">
            <input
              type="checkbox"
              checked={isRollingDeadline}
              onChange={(e) => setIsRollingDeadline(e.target.checked)}
              className="h-4 w-4 accent-[var(--accent-forest)]"
            />
            <span>Rolling / open until filled</span>
          </label>
          <p id="err-deadlineAt" className="field-error-msg">
            {fieldErrors.deadlineAt || "Select a closing date or mark as rolling."}
          </p>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="officialApplyUrl" className="block text-sm font-semibold">
            Official Application URL <span aria-hidden="true">*</span>
          </label>
          <span id="hint-officialApplyUrl" className="block text-xs text-[var(--text-muted)]">
            Must point directly to your institution&apos;s official application or careers page
            (https://...)
          </span>
          <input
            id="officialApplyUrl"
            name="officialApplyUrl"
            type="url"
            required
            spellCheck={false}
            aria-describedby="hint-officialApplyUrl"
            aria-invalid={fieldErrors.officialApplyUrl ? "true" : "false"}
            data-error="err-officialApplyUrl"
            className="field-control mt-1"
          />
          <p id="err-officialApplyUrl" className="field-error-msg">
            {fieldErrors.officialApplyUrl || "Enter a valid https:// application URL."}
          </p>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="description" className="block text-sm font-semibold">
            Role Summary, Eligibility &amp; Language Requirements <span aria-hidden="true">*</span>
          </label>
          <textarea
            id="description"
            name="description"
            rows={5}
            required
            minLength={40}
            aria-invalid={fieldErrors.description ? "true" : "false"}
            data-error="err-description"
            className="field-control mt-1.5"
          />
          <p id="err-description" className="field-error-msg">
            {fieldErrors.description || "Describe responsibilities and eligibility (40+ chars)."}
          </p>
        </div>
      </div>

      <div className="mt-6 space-y-3 border-t border-[var(--border-stone)] pt-5 text-sm">
        {PUBLIC_FEATURE_FLAGS.showAdsAndSponsors ? (
          <label className="flex cursor-pointer items-start gap-2.5">
            <input
              type="checkbox"
              name="wantsSponsoredUpgrade"
              className="mt-1 h-4 w-4 shrink-0 accent-[var(--accent-forest)]"
            />
            <span>
              Request information about <strong>Sponsored Opportunity Promotion</strong> (clearly
              labelled in the directory; subject to moderation approval).
            </span>
          </label>
        ) : null}

        <div>
          <label className="flex cursor-pointer items-start gap-2.5">
            <input
              type="checkbox"
              name="confirmationAuthentic"
              required
              aria-invalid={fieldErrors.confirmationAuthentic ? "true" : "false"}
              data-error="err-confirmationAuthentic"
              className="mt-1 h-4 w-4 shrink-0 accent-[var(--accent-forest)]"
            />
            <span>
              I confirm this opportunity is genuine, authorised by the host institution, and links
              to an official application page. <span aria-hidden="true">*</span>
            </span>
          </label>
          <p id="err-confirmationAuthentic" className="field-error-msg">
            {fieldErrors.confirmationAuthentic || "Please confirm listing authenticity."}
          </p>
        </div>
      </div>

      <div className="mt-6">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex min-h-[48px] items-center gap-2 rounded-md bg-[var(--accent-forest)] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[var(--accent-forest-hover)] disabled:opacity-60"
        >
          <Send size={16} aria-hidden="true" />
          <span>{submitting ? "Submitting for Review..." : "Submit Opportunity for Review"}</span>
        </button>
      </div>
    </form>
  );
}
