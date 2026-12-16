"use client";

import Link from "next/link";
import { Bookmark, ExternalLink } from "lucide-react";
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
      <article className="grid gap-3 border-b border-[var(--border-stone)] bg-transparent py-4 transition hover:bg-[var(--bg-surface)]/80 sm:grid-cols-12 sm:items-center sm:px-3">
        {/* Column 1: Deadline & Status Index */}
        <div className="sm:col-span-3">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            {isNewNotice ? <span className="notice-tag-new">New</span> : null}
            <span className="font-medium text-[var(--text-ink)] tabular-nums">
              {deadline.label}
            </span>
          </div>
          <p className="mt-0.5 text-xs text-[var(--text-muted)]">
            {opportunityMeta?.shortLabel ?? vacancy.opportunity_type}
            {vacancy.is_sponsored
              ? ` · ${vacancy.sponsor_label || "Sponsored"}`
              : ""}
          </p>
        </div>

        {/* Column 2: Title & Institution */}
        <div className="min-w-0 sm:col-span-6">
          <h2 className="font-editorial text-lg font-normal text-[var(--text-ink)] sm:text-xl">
            <Link
              href={`${ROUTES.jobs}/${vacancy.slug}`}
              className="hover:text-[var(--accent-bronze)] hover:underline"
            >
              {vacancy.title}
            </Link>
          </h2>
          <p className="mt-0.5 text-xs text-[var(--text-muted)]">
            <span className="font-medium text-[var(--text-ink)]">{institutionName}</span>
            {" · "}
            {vacancy.city ? `${vacancy.city}, ` : ""}
            {vacancy.country} ({vacancy.workplace_type})
            {vacancy.category_name ? ` · ${vacancy.category_name}` : ""}
          </p>
        </div>

        {/* Column 3: Quiet Save + Sharp Action */}
        <div className="flex shrink-0 items-center gap-4 sm:col-span-3 sm:justify-end">
          <button
            type="button"
            aria-pressed={saved}
            onClick={handleToggleSave}
            className={`inline-flex items-center gap-1 text-xs font-medium transition ${
              saved
                ? "text-[var(--accent-bronze)] underline"
                : "text-[var(--text-muted)] hover:text-[var(--text-ink)]"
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
              className="inline-flex min-h-[38px] items-center gap-1.5 border border-[var(--text-ink)] bg-transparent px-3.5 py-1.5 text-xs font-medium text-[var(--text-ink)] transition hover:bg-[var(--text-ink)] hover:text-[#fcfbf8]"
            >
              <span>Apply</span>
              <ExternalLink size={12} aria-hidden="true" />
            </a>
          ) : (
            <Link
              href={`${ROUTES.jobs}/${vacancy.slug}`}
              className="inline-flex min-h-[38px] items-center border border-[var(--border-strong)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-ink)] hover:border-[var(--text-ink)]"
            >
              Details →
            </Link>
          )}
        </div>
      </article>
    );
  }

  return (
    <article className="border border-[var(--border-stone)] bg-[var(--bg-surface)] p-6 transition hover:border-[var(--border-strong)]">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="font-semibold tracking-wider text-[var(--accent-bronze)] uppercase">
              {opportunityMeta?.shortLabel ?? vacancy.opportunity_type}
            </span>
            {vacancy.category_name ? (
              <span className="text-[var(--text-muted)]">{vacancy.category_name}</span>
            ) : null}
            {vacancy.is_sponsored ? (
              <span className="border-l border-[var(--accent-bronze)] pl-2 font-medium text-[var(--accent-bronze)]">
                {vacancy.sponsor_label || "Sponsored Opportunity"}
              </span>
            ) : null}
          </div>

          <h2 className="font-editorial text-2xl font-normal text-[var(--text-ink)]">
            <Link
              href={`${ROUTES.jobs}/${vacancy.slug}`}
              className="hover:text-[var(--accent-bronze)] hover:underline"
            >
              {vacancy.title}
            </Link>
          </h2>

          <p className="text-sm text-[var(--text-muted)]">
            <strong className="font-medium text-[var(--text-ink)]">{institutionName}</strong>
            {vacancy.institution_verified ? " (Verified) " : ""}
            {" · "}
            {vacancy.city ? `${vacancy.city}, ` : ""}
            {vacancy.country} ({vacancy.workplace_type})
          </p>
        </div>

        <button
          type="button"
          aria-pressed={saved}
          onClick={handleToggleSave}
          className={`inline-flex min-h-[40px] items-center gap-1.5 border px-3.5 py-1.5 text-xs font-medium transition ${
            saved
              ? "border-[var(--accent-bronze)] bg-[var(--accent-amber-bg)] text-[var(--accent-bronze)]"
              : "border-[var(--border-stone)] bg-transparent text-[var(--text-ink)] hover:border-[var(--text-ink)]"
          }`}
        >
          <Bookmark size={13} aria-hidden="true" />
          <span>{saved ? "Saved" : "Save"}</span>
        </button>
      </div>

      <p className="mt-4 text-sm leading-relaxed text-[var(--text-muted)]">{vacancy.summary}</p>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-stone)] pt-4">
        <div className="flex flex-wrap items-center gap-4 text-xs text-[var(--text-muted)]">
          <span className="font-medium text-[var(--text-ink)] tabular-nums">{deadline.label}</span>
          <span>Compensation: {vacancy.salary_text || "Not disclosed by institution"}</span>
        </div>

        {hasSafeApplyUrl ? (
          <a
            href={vacancy.official_apply_url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] items-center gap-1.5 bg-[var(--text-ink)] px-5 py-2 text-xs font-medium text-[#fcfbf8] transition hover:bg-[var(--accent-forest)]"
          >
            <span>Apply on Official Site</span>
            <ExternalLink size={13} aria-hidden="true" />
          </a>
        ) : (
          <span className="text-xs text-[var(--text-muted)]">
            Official application link pending verification
          </span>
        )}
      </div>
    </article>
  );
}
