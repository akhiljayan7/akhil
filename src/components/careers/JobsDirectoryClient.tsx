"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Bookmark, ChevronLeft, ChevronRight, Search, X } from "lucide-react";
import { HERITAGE_CAREER_CATEGORIES } from "@/data/career-categories";
import { OPPORTUNITY_TYPES, WORKPLACE_OPTIONS } from "@/lib/careers/validation";
import { useSavedJobs } from "@/lib/careers/use-saved-jobs";
import type { NormalizedVacancyQuery, VacancySearchResult } from "@/lib/careers/vacancies-repository";
import { doneTopLoading, notifyFeedback, startTopLoading } from "@/lib/feedback";
import { ROUTES } from "@/lib/routes";
import { VacancyCard } from "./VacancyCard";

interface JobsDirectoryClientProps {
  initialResult: VacancySearchResult;
  initialQuery: NormalizedVacancyQuery;
}

const DEFAULT_COUNTRIES = [
  "India",
  "Germany",
  "United Kingdom",
  "United Arab Emirates",
  "France",
  "Netherlands",
  "Switzerland",
  "United States",
  "Italy",
  "Japan",
];

export function JobsDirectoryClient({
  initialResult,
  initialQuery,
}: JobsDirectoryClientProps) {
  const router = useRouter();
  const { savedJobs } = useSavedJobs();

  const [result, setResult] = useState<VacancySearchResult>(initialResult);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [mountTimeMs, setMountTimeMs] = useState<number | null>(null);

  useEffect(() => {
    setMountTimeMs(Date.now());
  }, []);

  const [q, setQ] = useState(initialQuery.q);
  const [category, setCategory] = useState(initialQuery.category);
  const [opportunityType, setOpportunityType] = useState(initialQuery.type);
  const [country, setCountry] = useState(initialQuery.country);
  const [workplace, setWorkplace] = useState(initialQuery.workplace);
  const [deadline, setDeadline] = useState(initialQuery.deadline);
  const [sortBy, setSortBy] = useState(initialQuery.sort);

  const countryOptions = Array.from(
    new Set([
      ...result.facets.countries.map((c) => c.country),
      ...DEFAULT_COUNTRIES,
    ])
  );

  const executeSearch = async (overrides: Partial<NormalizedVacancyQuery> = {}) => {
    const next: NormalizedVacancyQuery = {
      q: overrides.q ?? q,
      category: overrides.category ?? category,
      type: overrides.type ?? opportunityType,
      country: overrides.country ?? country,
      workplace: overrides.workplace ?? workplace,
      deadline: overrides.deadline ?? deadline,
      sort: overrides.sort ?? sortBy,
      page: overrides.page ?? 1,
      pageSize: initialQuery.pageSize,
    };

    const sp = new URLSearchParams();
    if (next.q.trim()) sp.set("q", next.q.trim());
    if (next.category !== "all") sp.set("category", next.category);
    if (next.type !== "all") sp.set("type", next.type);
    if (next.country.trim()) sp.set("country", next.country.trim());
    if (next.workplace !== "all") sp.set("workplace", next.workplace);
    if (next.deadline !== "active") sp.set("deadline", next.deadline);
    if (next.sort !== "sponsored_first") sp.set("sort", next.sort);
    if (next.page > 1) sp.set("page", String(next.page));

    const qs = sp.toString();
    router.replace(qs ? `${ROUTES.jobs}?${qs}` : ROUTES.jobs, { scroll: false });

    setLoading(true);
    setErrorMsg(null);
    startTopLoading();
    try {
      const res = await fetch(`/api/vacancies${qs ? `?${qs}` : ""}`);
      if (!res.ok) {
        throw new Error("Search request failed");
      }
      const data = (await res.json()) as VacancySearchResult;
      setResult(data);
      notifyFeedback(
        `Showing ${data.total} ${data.total === 1 ? "job" : "jobs"}.`,
        "info"
      );
    } catch {
      const err = "Unable to refresh directory right now. Please try again.";
      setErrorMsg(err);
      notifyFeedback(err, "error");
    } finally {
      doneTopLoading();
      setLoading(false);
    }
  };

  const handleResetFilters = () => {
    setQ("");
    setCategory("all");
    setOpportunityType("all");
    setCountry("");
    setWorkplace("all");
    setDeadline("active");
    setSortBy("sponsored_first");
    void executeSearch({
      q: "",
      category: "all",
      type: "all",
      country: "",
      workplace: "all",
      deadline: "active",
      sort: "sponsored_first",
      page: 1,
    });
  };

  const activeChips: Array<{ label: string; onClear: () => void }> = [];
  if (q.trim()) {
    activeChips.push({
      label: `Search: "${q.trim()}"`,
      onClear: () => {
        setQ("");
        void executeSearch({ q: "", page: 1 });
      },
    });
  }
  if (category !== "all") {
    activeChips.push({
      label: `Sector: ${category}`,
      onClear: () => {
        setCategory("all");
        void executeSearch({ category: "all", page: 1 });
      },
    });
  }
  if (opportunityType !== "all") {
    activeChips.push({
      label: `Format: ${opportunityType}`,
      onClear: () => {
        setOpportunityType("all");
        void executeSearch({ type: "all", page: 1 });
      },
    });
  }
  if (country.trim()) {
    activeChips.push({
      label: `Country: ${country.trim()}`,
      onClear: () => {
        setCountry("");
        void executeSearch({ country: "", page: 1 });
      },
    });
  }
  if (workplace !== "all") {
    activeChips.push({
      label: `Workplace: ${workplace}`,
      onClear: () => {
        setWorkplace("all");
        void executeSearch({ workplace: "all", page: 1 });
      },
    });
  }

  return (
    <div className="space-y-8">
      {/* Search & Multi-Facet Filter Bar */}
      <search>
        <form
          action={ROUTES.jobs}
          method="GET"
          className="colourful-card rounded-[16px] p-5"
          onSubmit={(e) => {
            e.preventDefault();
            void executeSearch({ page: 1 });
          }}
        >
          <div className="grid gap-4 text-left md:grid-cols-12">
            <div className="md:col-span-5">
              <label
                htmlFor="job-search-q"
                className="block text-xs font-semibold text-[var(--text-ink)]"
              >
                Keywords, institution or material
              </label>
              <div className="relative mt-1.5">
                <Search
                  size={16}
                  className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-[var(--text-muted)]"
                  aria-hidden="true"
                />
                <input
                  id="job-search-q"
                  name="q"
                  type="search"
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Role, material, or museum..."
                  enterKeyHint="search"
                  autoCorrect="off"
                  spellCheck={false}
                  className="field-control field-control--search"
                />
              </div>
            </div>

            <div className="md:col-span-4">
              <label
                htmlFor="job-filter-country"
                className="block text-xs font-semibold text-[var(--text-ink)]"
              >
                Country or region
              </label>
              <input
                id="job-filter-country"
                name="country"
                type="text"
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                placeholder="India, Germany, United Kingdom, UAE"
                list="heritage-countries-datalist"
                className="field-control mt-1.5"
              />
              <datalist id="heritage-countries-datalist">
                {countryOptions.map((c) => (
                  <option key={c} value={c} />
                ))}
              </datalist>
            </div>

            <div className="md:col-span-3">
              <label
                htmlFor="job-filter-category"
                className="block text-xs font-semibold text-[var(--text-ink)]"
              >
                Category
              </label>
              <select
                id="job-filter-category"
                name="category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="field-control mt-1.5"
              >
                <option value="all">All sectors</option>
                {HERITAGE_CAREER_CATEGORIES.map((cat) => (
                  <option key={cat.slug} value={cat.slug}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {showAdvanced ? (
            <div
              id="advanced-job-filters"
              className="mt-5 grid gap-5 border-t border-[var(--border-stone)] pt-5 text-left lg:grid-cols-12"
            >
              <fieldset className="lg:col-span-6">
                <legend className="text-xs font-semibold text-[var(--text-ink)]">
                  Opportunity type
                </legend>
                <div className="mt-2 flex flex-wrap gap-2">
                  <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[var(--border-stone)] bg-[var(--bg-ivory)] px-3 py-1.5 text-xs font-medium">
                    <input
                      type="radio"
                      name="type"
                      value="all"
                      checked={opportunityType === "all"}
                      onChange={() => setOpportunityType("all")}
                      className="accent-[var(--accent-forest)]"
                    />
                    <span>All</span>
                  </label>
                  {OPPORTUNITY_TYPES.map((opt) => (
                    <label
                      key={opt.value}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[var(--border-stone)] bg-[var(--bg-ivory)] px-3 py-1.5 text-xs font-medium"
                    >
                      <input
                        type="radio"
                        name="type"
                        value={opt.value}
                        checked={opportunityType === opt.value}
                        onChange={() => setOpportunityType(opt.value)}
                        className="accent-[var(--accent-forest)]"
                      />
                      <span>{opt.shortLabel}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <fieldset className="lg:col-span-3">
                <legend className="text-xs font-semibold text-[var(--text-ink)]">
                  Workplace mode
                </legend>
                <div className="mt-2 flex flex-wrap gap-2">
                  <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[var(--border-stone)] bg-[var(--bg-ivory)] px-3 py-1.5 text-xs font-medium">
                    <input
                      type="radio"
                      name="workplace"
                      value="all"
                      checked={workplace === "all"}
                      onChange={() => setWorkplace("all")}
                      className="accent-[var(--accent-forest)]"
                    />
                    <span>Any</span>
                  </label>
                  {WORKPLACE_OPTIONS.map((wp) => (
                    <label
                      key={wp.value}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[var(--border-stone)] bg-[var(--bg-ivory)] px-3 py-1.5 text-xs font-medium"
                    >
                      <input
                        type="radio"
                        name="workplace"
                        value={wp.value}
                        checked={workplace === wp.value}
                        onChange={() => setWorkplace(wp.value)}
                        className="accent-[var(--accent-forest)]"
                      />
                      <span>{wp.label}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <div className="grid gap-3 sm:grid-cols-2 lg:col-span-3 lg:grid-cols-1">
                <div>
                  <label
                    htmlFor="job-deadline-mode"
                    className="block text-xs font-semibold text-[var(--text-ink)]"
                  >
                    Deadline window
                  </label>
                  <select
                    id="job-deadline-mode"
                    name="deadline"
                    value={deadline}
                    onChange={(e) =>
                      setDeadline(e.target.value as NormalizedVacancyQuery["deadline"])
                    }
                    className="field-control mt-1.5"
                  >
                    <option value="active">Open deadlines</option>
                    <option value="closing_14d">Closing within 14 days</option>
                    <option value="rolling">Rolling deadlines</option>
                    <option value="all">Include closed listings</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="job-sort"
                    className="block text-xs font-semibold text-[var(--text-ink)]"
                  >
                    Sort by
                  </label>
                  <select
                    id="job-sort"
                    name="sort"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as NormalizedVacancyQuery["sort"])}
                    className="field-control mt-1.5"
                  >
                    <option value="sponsored_first">Featured and newest</option>
                    <option value="deadline_soon">Closing soonest</option>
                    <option value="newest">Recently published</option>
                    <option value="relevance">Keyword relevance</option>
                  </select>
                </div>
              </div>
            </div>
          ) : null}

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-stone)] pt-4">
            <div className="flex flex-wrap items-center gap-4">
              <Link
                href={ROUTES.careersAccount}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-forest)] hover:underline"
              >
                <Bookmark size={13} aria-hidden="true" />
                <span>Saved jobs ({savedJobs.length})</span>
              </Link>
              <button
                type="button"
                aria-expanded={showAdvanced}
                aria-controls="advanced-job-filters"
                onClick={() => setShowAdvanced((v) => !v)}
                className="text-xs font-semibold text-[var(--accent-bronze)] hover:text-[var(--text-ink)] hover:underline"
              >
                {showAdvanced ? "Hide extra filters" : "More filters"}
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleResetFilters}
                className="rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-stone)] px-4 py-2 text-xs font-medium text-[var(--text-ink)] hover:border-[var(--text-muted)]"
              >
                Clear filters
              </button>
              <button
                type="submit"
                disabled={loading}
                className="heritage-accent-pill inline-flex items-center rounded-[10px] px-5 py-2 text-xs font-semibold transition hover:opacity-90 disabled:opacity-60"
              >
                <span>{loading ? "Searching..." : "Apply filters"}</span>
              </button>
            </div>
          </div>
        </form>
      </search>

      {/* Active Filter Chips */}
      {activeChips.length > 0 ? (
        <div className="flex flex-wrap items-center gap-2">
          {activeChips.map((chip) => (
            <button
              key={chip.label}
              type="button"
              onClick={chip.onClear}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1 text-xs font-medium text-[var(--text-ink)] hover:border-[var(--accent-forest)]"
            >
              <span>{chip.label}</span>
              <X size={12} aria-hidden="true" />
            </button>
          ))}
        </div>
      ) : null}

      {errorMsg ? (
        <p role="alert" className="rounded-md border border-[#e4b4b0] bg-[#fef3f2] p-3 text-xs text-[#912018]">
          {errorMsg}
        </p>
      ) : null}

      {/* Results Header */}
      <div className="colourful-card flex flex-wrap items-center justify-between gap-3 rounded-[12px] px-5 py-3 text-left">
        <p className="text-sm text-[var(--text-muted)]" role="status" aria-live="polite">
          Showing <strong className="text-[var(--text-ink)]">{result.total}</strong>{" "}
          {result.total === 1 ? "job" : "jobs"}
        </p>
        <p className="text-xs text-[var(--text-muted)]">List</p>
      </div>

      {/* Vacancy Results or Empty State */}
      {result.vacancies.length > 0 ? (
        <>
          <div className="space-y-3">
            {result.vacancies.map((vacancy) => {
              const pubMs = vacancy.published_at ? Date.parse(vacancy.published_at) : NaN;
              const isNew =
                mountTimeMs !== null && Number.isFinite(pubMs) && mountTimeMs - pubMs < 14 * 86_400_000;
              return <VacancyCard key={vacancy.id} vacancy={vacancy} isNewNotice={isNew} />;
            })}
          </div>

          {result.totalPages > 1 ? (
            <nav
              aria-label="Pagination"
              className="flex items-center justify-between pt-2"
            >
              <button
                type="button"
                disabled={result.page <= 1 || loading}
                onClick={() => void executeSearch({ page: result.page - 1 })}
                className="colourful-card inline-flex items-center gap-1.5 rounded-[10px] px-4 py-2 text-xs font-medium text-[var(--text-ink)] disabled:opacity-40"
              >
                <ChevronLeft size={14} aria-hidden="true" />
                <span>Previous</span>
              </button>
              <span className="text-xs text-[var(--text-muted)] tabular-nums">
                Page {result.page} of {result.totalPages}
              </span>
              <button
                type="button"
                disabled={result.page >= result.totalPages || loading}
                onClick={() => void executeSearch({ page: result.page + 1 })}
                className="colourful-card inline-flex items-center gap-1.5 rounded-[10px] px-4 py-2 text-xs font-medium text-[var(--text-ink)] disabled:opacity-40"
              >
                <span>Next</span>
                <ChevronRight size={14} aria-hidden="true" />
              </button>
            </nav>
          ) : null}
        </>
      ) : (
        <div className="colourful-card rounded-[16px] px-6 py-10 text-left sm:px-10 sm:py-12">
          <div className="max-w-[70ch] space-y-4">
            <h2 className="gallery-h2 text-[var(--text-ink)]">
              {activeChips.length > 0
                ? "No jobs match these filters"
                : "No open jobs are listed right now"}
            </h2>
            <p className="text-sm leading-relaxed text-[var(--text-muted)]">
              {activeChips.length > 0
                ? "No jobs match these filters. Clear filters to see all listings."
                : "There are currently no published open jobs. Check back later, set up job alerts, or submit a listing on the Submit a job page."}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              {activeChips.length > 0 ? (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="heritage-accent-pill inline-flex min-h-[40px] items-center justify-center rounded-[10px] px-5 py-2 text-xs font-semibold transition hover:opacity-90"
                >
                  Clear filters
                </button>
              ) : null}
              <Link
                href={ROUTES.employers}
                className="inline-flex min-h-[40px] items-center justify-center rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-stone)] px-5 py-2 text-xs font-medium text-[var(--text-ink)] no-underline transition hover:border-[var(--text-muted)]"
              >
                Submit a job
              </Link>
              <Link
                href={ROUTES.careersAccount}
                className="inline-flex min-h-[40px] items-center justify-center rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-stone)] px-5 py-2 text-xs font-medium text-[var(--text-ink)] no-underline transition hover:border-[var(--text-muted)]"
              >
                Job alerts
              </Link>
              <Link
                href={ROUTES.resources}
                className="text-xs font-medium text-[var(--text-ink)] underline underline-offset-4"
              >
                Career resources
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
