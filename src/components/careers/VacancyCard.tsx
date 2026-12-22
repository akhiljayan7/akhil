"use client";

import Link from "next/link";
import { Bookmark, ExternalLink } from "lucide-react";
import {
  getDeadlineStatus,
  isSafeHttpUrl,
  isSearchListingUrl,
  OPPORTUNITY_TYPES,
} from "@/lib/careers/validation";
import { useSavedJobs } from "@/lib/careers/use-saved-jobs";
import { notifyFeedback } from "@/lib/feedback";
import { ROUTES } from "@/lib/routes";
import type { VacancyWithRelations } from "@/types/careers";

interface VacancyCardProps {
  vacancy: VacancyWithRelations;
  isNewNotice?: boolean;
}

export function VacancyCard({ vacancy, isNewNotice = false }: VacancyCardProps) {
  const { isSaved, toggleSave } = useSavedJobs();
  const saved = isSaved(vacancy.id);

  const institutionName =
    vacancy.institution_name || vacancy.institution_name_override || "Heritage institution";
  const opportunityMeta = OPPORTUNITY_TYPES.find((o) => o.value === vacancy.opportunity_type);
  const deadline = getDeadlineStatus(vacancy.deadline_at, vacancy.is_rolling_deadline);
  const hasSafeApplyUrl = isSafeHttpUrl(vacancy.official_apply_url);
  const linksToSearchPage = hasSafeApplyUrl && isSearchListingUrl(vacancy.official_apply_url);
  const isExpired = deadline.status === "expired";

  const locationLabel = vacancy.city ? `${vacancy.city}, ${vacancy.country}` : vacancy.country;

  const actionLabel = linksToSearchPage
    ? `Search job board for roles in ${locationLabel}`
    : `Apply on ${institutionName}`;

  const handleToggleSave = () => {
    toggleSave({
      id: vacancy.id,
      slug: vacancy.slug,
      title: vacancy.title,
      institutionName,
      country: vacancy.country,
      opportunityType: vacancy.opportunity_type,
      deadlineAt: vacancy.deadline_at,
    });
    notifyFeedback(
      saved ? `Removed "${vacancy.title}" from Saved jobs.` : `Saved "${vacancy.title}" to Saved jobs.`,
      saved ? "info" : "success"
    );
  };

  return (
    <article className="studio-tile grid gap-4 rounded-[16px] px-5 py-5 text-left transition hover:border-[var(--border-strong)] sm:px-6 lg:grid-cols-12 lg:items-center">
      {/* Column 1: Title & Category */}
      <div className="min-w-0 lg:col-span-4">
        <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-muted)]">
          {isNewNotice ? (
            <span className="rounded-full bg-[var(--accent-amber-bg)] px-2 py-0.5 text-[11px] font-semibold text-[var(--studio-accent)]">
              New
            </span>
          ) : null}
          <span>{opportunityMeta?.shortLabel ?? vacancy.opportunity_type}</span>
          {vacancy.category_name ? <span>({vacancy.category_name})</span> : null}
        </div>
        <h2 className="mt-1 text-lg font-semibold tracking-[-0.02em] text-[var(--text-ink)]">
          <Link
            href={`${ROUTES.jobs}/${vacancy.slug}`}
            className="text-[var(--text-ink)] no-underline hover:text-[var(--studio-accent)] hover:underline"
          >
            {vacancy.title}
          </Link>
        </h2>
      </div>

      {/* Column 2: Institution */}
      <div className="min-w-0 lg:col-span-3">
        <p className="text-xs text-[var(--text-muted)]">Institution</p>
        <p className="mt-0.5 text-sm font-medium text-[var(--text-ink)]">{institutionName}</p>
      </div>

      {/* Column 3: Country & Format */}
      <div className="min-w-0 lg:col-span-2">
        <p className="text-xs text-[var(--text-muted)]">Country</p>
        <p className="mt-0.5 text-sm text-[var(--text-ink)]">
          {locationLabel} ({vacancy.workplace_type})
        </p>
      </div>

      {/* Column 4: Deadline & Actions */}
      <div className="flex flex-col gap-3 lg:col-span-3 lg:items-start">
        <div>
          <p className="text-xs text-[var(--text-muted)]">Deadline</p>
          <p
            className={`mt-0.5 text-sm font-medium tabular-nums ${
              isExpired ? "text-red-400" : "text-[var(--text-ink)]"
            }`}
          >
            {deadline.label}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            aria-pressed={saved}
            onClick={handleToggleSave}
            className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-[10px] border px-3.5 py-1.5 text-xs font-medium transition ${
              saved
                ? "border-[var(--studio-accent)] bg-[var(--accent-amber-bg)] text-[var(--studio-accent)]"
                : "border-[var(--border-strong)] bg-[var(--bg-stone)] text-[var(--text-ink)] hover:border-[var(--text-muted)]"
            }`}
          >
            <Bookmark size={13} aria-hidden="true" />
            <span>{saved ? "Saved" : "Save"}</span>
          </button>

          {!isExpired && hasSafeApplyUrl ? (
            <a
              href={vacancy.official_apply_url}
              target="_blank"
              rel="noopener noreferrer"
              className="heritage-accent-pill inline-flex min-h-[38px] items-center gap-1.5 rounded-[10px] px-4 py-1.5 text-xs font-semibold no-underline transition hover:opacity-90"
            >
              <span>{actionLabel}</span>
              <ExternalLink size={12} aria-hidden="true" />
            </a>
          ) : (
            <Link
              href={`${ROUTES.jobs}/${vacancy.slug}`}
              className="inline-flex min-h-[38px] items-center rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-stone)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-ink)] no-underline hover:border-[var(--text-muted)]"
            >
              View job details
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
