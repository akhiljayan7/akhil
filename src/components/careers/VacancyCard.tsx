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
      <article className="colourful-card grid gap-4 rounded-[16px] px-5 py-5 transition hover:border-black/20 sm:grid-cols-12 sm:items-center sm:px-6">
        {/* Column 1: Deadline & Format */}
        <div className="sm:col-span-3">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            {isNewNotice ? <span className="notice-tag-new">New</span> : null}
            <span className="font-medium text-black tabular-nums">{deadline.label}</span>
          </div>
          <p className="mt-1 text-xs text-[#6e6e6e]">
            {opportunityMeta?.shortLabel ?? vacancy.opportunity_type}
            {vacancy.is_sponsored ? ` · ${vacancy.sponsor_label || "Sponsored"}` : ""}
          </p>
        </div>

        {/* Column 2: Title & Institution */}
        <div className="min-w-0 sm:col-span-6">
          <h2 className="text-lg font-semibold tracking-[-0.02em] text-black sm:text-xl">
            <Link
              href={`${ROUTES.jobs}/${vacancy.slug}`}
              className="text-black no-underline hover:text-black/65"
            >
              {vacancy.title}
            </Link>
          </h2>
          <p className="mt-1 text-xs text-[#6e6e6e]">
            <span className="font-medium text-black">{institutionName}</span>
            {" · "}
            {vacancy.city ? `${vacancy.city}, ` : ""}
            {vacancy.country} ({vacancy.workplace_type})
            {vacancy.category_name ? ` · ${vacancy.category_name}` : ""}
          </p>
        </div>

        {/* Column 3: Aligned Save + Rounded Pill Action */}
        <div className="flex shrink-0 items-center justify-between gap-3 pt-1 sm:col-span-3 sm:justify-end sm:pt-0">
          <button
            type="button"
            aria-pressed={saved}
            onClick={handleToggleSave}
            className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-[10px] border px-3.5 py-1.5 text-xs font-medium transition ${
              saved
                ? "border-black bg-black/[0.06] text-black"
                : "border-black/15 bg-white/80 text-black hover:border-black"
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
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-[10px] bg-black px-4 py-1.5 text-xs font-medium text-white no-underline transition hover:bg-black/80"
            >
              <span>Apply</span>
              <ExternalLink size={12} aria-hidden="true" />
            </a>
          ) : (
            <Link
              href={`${ROUTES.jobs}/${vacancy.slug}`}
              className="inline-flex min-h-[38px] items-center rounded-[10px] border border-black/15 px-3.5 py-1.5 text-xs font-medium text-black no-underline hover:border-black"
            >
              Details →
            </Link>
          )}
        </div>
      </article>
    );
  }

  return (
    <article className="colourful-card rounded-[16px] p-5 transition hover:border-black/20 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="font-semibold tracking-[-0.01em] text-black">
              {opportunityMeta?.shortLabel ?? vacancy.opportunity_type}
            </span>
            {vacancy.category_name ? (
              <span className="text-[#6e6e6e]">{vacancy.category_name}</span>
            ) : null}
            {vacancy.is_sponsored ? (
              <span className="rounded-[6px] bg-[#f5f5f5] px-2 py-0.5 font-medium text-black">
                {vacancy.sponsor_label || "Sponsored"}
              </span>
            ) : null}
          </div>

          <h2 className="text-xl font-semibold tracking-[-0.03em] text-black sm:text-2xl">
            <Link
              href={`${ROUTES.jobs}/${vacancy.slug}`}
              className="text-black no-underline hover:text-black/65"
            >
              {vacancy.title}
            </Link>
          </h2>

          <p className="text-sm text-[#6e6e6e]">
            <strong className="font-medium text-black">{institutionName}</strong>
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
          className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-[10px] border px-3.5 py-1.5 text-xs font-medium transition ${
            saved
              ? "border-black bg-[#f5f5f5] text-black"
              : "border-black/15 bg-white text-black hover:border-black"
          }`}
        >
          <Bookmark size={13} aria-hidden="true" />
          <span>{saved ? "Saved" : "Save"}</span>
        </button>
      </div>

      <p className="mt-4 text-sm leading-relaxed text-[#6e6e6e]">{vacancy.summary}</p>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-black/[0.06] pt-4">
        <div className="flex flex-wrap items-center gap-4 text-xs text-[#6e6e6e]">
          <span className="font-medium text-black tabular-nums">{deadline.label}</span>
          <span>Compensation: {vacancy.salary_text || "Not disclosed by institution"}</span>
        </div>

        {hasSafeApplyUrl ? (
          <a
            href={vacancy.official_apply_url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-[10px] bg-black px-5 py-2 text-xs font-medium text-white no-underline transition hover:bg-black/80"
          >
            <span>Apply on Official Site</span>
            <ExternalLink size={13} aria-hidden="true" />
          </a>
        ) : (
          <span className="text-xs text-[#6e6e6e]">
            Official application link pending verification
          </span>
        )}
      </div>
    </article>
  );
}
