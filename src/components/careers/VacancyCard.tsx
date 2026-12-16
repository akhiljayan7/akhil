"use client";

import Link from "next/link";
import { Bookmark, Building2, CalendarClock, ExternalLink, MapPin, ShieldCheck } from "lucide-react";
import { getDeadlineStatus, isSafeHttpUrl, OPPORTUNITY_TYPES } from "@/lib/careers/validation";
import { useSavedJobs } from "@/lib/careers/use-saved-jobs";
import { ROUTES } from "@/lib/routes";
import type { VacancyWithRelations } from "@/types/careers";

interface VacancyCardProps {
  vacancy: VacancyWithRelations;
  variant?: "card" | "notice";
  isNewNotice?: boolean;
}

export function VacancyCard({
  vacancy,
  variant = "card",
  isNewNotice = false,
}: VacancyCardProps) {
  const { isSaved, toggleSave } = useSavedJobs();
  const saved = isSaved(vacancy.id);

  const institutionName =
    vacancy.institution_name || vacancy.institution_name_override || "Heritage Institution";
  const opportunityMeta = OPPORTUNITY_TYPES.find((o) => o.value === vacancy.opportunity_type);
  const deadline = getDeadlineStatus(vacancy.deadline_at, vacancy.is_rolling_deadline);
  const hasSafeApplyUrl = isSafeHttpUrl(vacancy.official_apply_url);

  const deadlineBadgeStyles =
    deadline.status === "expired"
      ? "border-[#e4b4b0] bg-[#fef3f2] text-[#912018]"
      : deadline.status === "urgent"
        ? "border-[var(--accent-amber-border)] bg-[var(--accent-amber-bg)] text-[var(--accent-bronze)]"
        : "border-[#b6cabd] bg-[#edf4ef] text-[var(--accent-forest)]";

  const handleToggleSave = () =>
    toggleSave({
      id: vacancy.id,
      slug: vacancy.slug,
      title: vacancy.title,
      institutionName,
      country: vacancy.country,
      opportunityType: vacancy.opportunity_type,
      deadlineAt: vacancy.deadline_at,
    });

  if (variant === "notice") {
    return (
      <article className="flex flex-col justify-between gap-3 border-b border-[var(--border-stone)] bg-[var(--bg-surface)] px-4 py-3.5 transition hover:bg-[var(--bg-stone)]/40 sm:flex-row sm:items-center">
        <div className="min-w-0 space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            {isNewNotice ? <span className="notice-new-badge">New</span> : null}
            <span className="rounded bg-[var(--bg-stone)] px-2 py-0.5 text-[11px] font-semibold text-[var(--accent-forest)]">
              {opportunityMeta?.shortLabel ?? vacancy.opportunity_type}
            </span>
            {vacancy.is_sponsored ? (
              <span className="rounded border border-[var(--accent-amber-border)] bg-[var(--accent-amber-bg)] px-2 py-0.5 text-[11px] font-semibold text-[var(--accent-bronze)]">
                {vacancy.sponsor_label || "Sponsored"}
              </span>
            ) : null}
            <span
              className={`inline-flex items-center gap-1 rounded border px-2 py-0.5 text-[11px] font-semibold ${deadlineBadgeStyles}`}
            >
              <CalendarClock size={11} aria-hidden="true" />
              <span>{deadline.label}</span>
            </span>
          </div>

          <h2 className="font-editorial text-base font-bold text-[var(--text-ink)] sm:text-lg">
            <Link
              href={`${ROUTES.jobs}/${vacancy.slug}`}
              className="hover:text-[var(--accent-forest)] hover:underline"
            >
              {vacancy.title}
            </Link>
          </h2>

          <p className="text-xs text-[var(--text-muted)]">
            <strong className="font-semibold text-[var(--text-ink)]">{institutionName}</strong>
            {" · "}
            {vacancy.city ? `${vacancy.city}, ` : ""}
            {vacancy.country} ({vacancy.workplace_type})
            {vacancy.category_name ? ` · ${vacancy.category_name}` : ""}
            {vacancy.published_at ? ` · Posted ${vacancy.published_at.slice(0, 10)}` : ""}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            aria-pressed={saved}
            onClick={handleToggleSave}
            className={`inline-flex min-h-[38px] items-center gap-1 rounded border px-2.5 py-1.5 text-xs font-semibold transition ${
              saved
                ? "border-[var(--accent-forest)] bg-[#edf4ef] text-[var(--accent-forest)]"
                : "border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-ink)] hover:border-[var(--accent-forest)]"
            }`}
          >
            <Bookmark size={13} aria-hidden="true" />
            <span>{saved ? "Saved" : "Save"}</span>
          </button>

          {hasSafeApplyUrl ? (
            <a
              href={vacancy.official_apply_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[38px] items-center gap-1 rounded bg-[var(--accent-forest)] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[var(--accent-forest-hover)]"
            >
              <span>Official Link</span>
              <ExternalLink size={12} aria-hidden="true" />
            </a>
          ) : (
            <Link
              href={`${ROUTES.jobs}/${vacancy.slug}`}
              className="inline-flex min-h-[38px] items-center rounded border border-[var(--border-strong)] px-3 py-1.5 text-xs font-semibold text-[var(--accent-forest)] hover:underline"
            >
              Details →
            </Link>
          )}
        </div>
      </article>
    );
  }

  return (
    <article className="rounded-xl border border-[var(--border-stone)] bg-[var(--bg-surface)] p-6 transition hover:border-[var(--border-strong)]">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded bg-[var(--bg-stone)] px-2.5 py-0.5 text-xs font-semibold text-[var(--accent-forest)]">
              {opportunityMeta?.shortLabel ?? vacancy.opportunity_type}
            </span>
            {vacancy.category_name ? (
              <span className="rounded border border-[var(--border-stone)] px-2.5 py-0.5 text-xs font-medium text-[var(--text-muted)]">
                {vacancy.category_name}
              </span>
            ) : null}
            {vacancy.is_sponsored ? (
              <span className="rounded border border-[var(--accent-amber-border)] bg-[var(--accent-amber-bg)] px-2.5 py-0.5 text-xs font-semibold text-[var(--accent-bronze)]">
                {vacancy.sponsor_label || "Sponsored Opportunity"}
              </span>
            ) : null}
          </div>

          <h2 className="font-editorial text-xl font-bold text-[var(--text-ink)]">
            <Link
              href={`${ROUTES.jobs}/${vacancy.slug}`}
              className="hover:text-[var(--accent-forest)] hover:underline"
            >
              {vacancy.title}
            </Link>
          </h2>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-[var(--text-muted)]">
            <span className="inline-flex items-center gap-1.5 font-medium text-[var(--text-ink)]">
              <Building2 size={15} className="text-[var(--accent-bronze)]" aria-hidden="true" />
              <span>{institutionName}</span>
              {vacancy.institution_verified ? (
                <ShieldCheck
                  size={15}
                  className="text-[var(--accent-forest)]"
                  aria-label="Verified institution"
                />
              ) : null}
            </span>
            <span className="inline-flex items-center gap-1">
              <MapPin size={14} aria-hidden="true" />
              <span>
                {vacancy.city ? `${vacancy.city}, ` : ""}
                {vacancy.country} ({vacancy.workplace_type})
              </span>
            </span>
          </div>
        </div>

        <button
          type="button"
          aria-pressed={saved}
          onClick={handleToggleSave}
          className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-md border px-3.5 py-2 text-xs font-semibold transition ${
            saved
              ? "border-[var(--accent-forest)] bg-[#edf4ef] text-[var(--accent-forest)]"
              : "border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-ink)] hover:border-[var(--accent-forest)]"
          }`}
        >
          <Bookmark size={14} aria-hidden="true" />
          <span>{saved ? "Saved" : "Save"}</span>
        </button>
      </div>

      <p className="mt-4 text-sm leading-relaxed text-[var(--text-muted)]">{vacancy.summary}</p>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-stone)] pt-4">
        <div className="flex flex-wrap items-center gap-3 text-xs">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-semibold ${deadlineBadgeStyles}`}
          >
            <CalendarClock size={13} aria-hidden="true" />
            <span>{deadline.label}</span>
          </span>
          <span className="text-[var(--text-muted)]">
            <strong className="text-[var(--text-ink)]">Compensation:</strong>{" "}
            {vacancy.salary_text || "Not disclosed by institution"}
          </span>
        </div>

        {hasSafeApplyUrl ? (
          <a
            href={vacancy.official_apply_url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md bg-[var(--accent-forest)] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[var(--accent-forest-hover)]"
          >
            <span>Apply on Official Site</span>
            <ExternalLink size={14} aria-hidden="true" />
          </a>
        ) : (
          <span className="text-xs font-medium text-[var(--text-muted)]">
            Official application link pending verification
          </span>
        )}
      </div>
    </article>
  );
}
