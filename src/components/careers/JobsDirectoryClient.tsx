"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Bookmark, ChevronLeft, ChevronRight, LayoutList, Rows3, Search, X } from "lucide-react";
import { HERITAGE_CAREER_CATEGORIES } from "@/data/career-categories";
import { OPPORTUNITY_TYPES, WORKPLACE_OPTIONS } from "@/lib/careers/validation";
import { useSavedJobs } from "@/lib/careers/use-saved-jobs";
import type { NormalizedVacancyQuery, VacancySearchResult } from "@/lib/careers/vacancies-repository";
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
  const [viewMode, setViewMode] = useState<"notice" | "card">("notice");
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
    try {
      const res = await fetch(`/api/vacancies${qs ? `?${qs}` : ""}`);
      if (!res.ok) {
        throw new Error("Search request failed");
      }
      const data = (await res.json()) as VacancySearchResult;
      setResult(data);
    } catch {
      setErrorMsg("Unable to refresh directory right now. Please try again.");
    } finally {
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
          className="border border-[var(--border-stone)] bg-[var(--bg-surface)] p-5"
          onSubmit={(e) => {
            e.preventDefault();
            void executeSearch({ page: 1 });
          }}
        >
          <div className="grid gap-4 md:grid-cols-12">
            <div className="md:col-span-5">
              <label
                htmlFor="job-search-q"
                className="block text-xs font-semibold tracking-wider text-[var(--text-ink)] uppercase"
              >
                Keywords, Institution or Material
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
                  placeholder="e.g. conservation, registrar, FSJ, provenance..."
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
                className="block text-xs font-semibold tracking-wider text-[var(--text-ink)] uppercase"
              >
                Country or Region
              </label>
              <input
                id="job-filter-country"
                name="country"
                type="text"
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                placeholder="e.g. India, Germany, UK, UAE"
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
                className="block text-xs font-semibold tracking-wider text-[var(--text-ink)] uppercase"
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
                <option value="all">All 8 Heritage Sectors</option>
                {HERITAGE_CAREER_CATEGORIES.map((cat) => (
                  <option key={cat.slug} value={cat.slug}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {showAdvanced ? (
            <div className="mt-5 grid gap-5 border-t border-[var(--border-stone)] pt-5 lg:grid-cols-12">
              <fieldset className="lg:col-span-6">
                <legend className="text-xs font-semibold tracking-wider text-[var(--text-ink)] uppercase">
                  Opportunity Type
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
                <legend className="text-xs font-semibold tracking-wider text-[var(--text-ink)] uppercase">
                  Workplace Mode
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
                    className="block text-xs font-semibold tracking-wider text-[var(--text-ink)] uppercase"
                  >
                    Deadline Window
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
                    <option value="active">Open &amp; Rolling Deadlines</option>
                    <option value="closing_14d">Closing Within 14 Days</option>
                    <option value="rolling">Rolling Deadlines Only</option>
                    <option value="all">Include Expired</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="job-sort"
                    className="block text-xs font-semibold tracking-wider text-[var(--text-ink)] uppercase"
                  >
                    Sort By
                  </label>
                  <select
                    id="job-sort"
                    name="sort"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as NormalizedVacancyQuery["sort"])}
                    className="field-control mt-1.5"
                  >
                    <option value="sponsored_first">Sponsored &amp; Newest</option>
                    <option value="deadline_soon">Closing Soonest</option>
                    <option value="newest">Recently Published</option>
                    <option value="relevance">Keyword Relevance</option>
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
                <span>Saved Jobs ({savedJobs.length})</span>
              </Link>
              <button
                type="button"
                onClick={() => setShowAdvanced((v) => !v)}
                className="text-xs font-semibold text-[var(--accent-bronze)] hover:text-[var(--text-ink)] hover:underline"
              >
                {showAdvanced ? "Hide Detailed Filters ▲" : "More Filters (Type, Mode, Deadline) ▼"}
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleResetFilters}
                className="border border-[var(--border-stone)] px-4 py-2 text-xs font-medium text-[var(--text-ink)] hover:border-[var(--text-ink)]"
              >
                Reset
              </button>
              <button
                type="submit"
                disabled={loading}
                className="inline-flex items-center bg-[var(--text-ink)] px-5 py-2 text-xs font-medium text-[#fcfbf8] transition hover:bg-[var(--accent-forest)] disabled:opacity-60"
              >
                <span>{loading ? "Searching..." : "Apply Filters"}</span>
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

      {/* Results Header & Layout Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-stone)] pb-3">
        <p className="text-sm text-[var(--text-muted)]" role="status" aria-live="polite">
          Showing <strong className="text-[var(--text-ink)]">{result.vacancies.length}</strong> of{" "}
          <strong className="text-[var(--text-ink)]">{result.total}</strong> verified{" "}
          {result.total === 1 ? "notification" : "notifications"}
          {result.source === "unconfigured" ? " · Ready after connecting Supabase" : ""}
        </p>

        <div className="flex flex-wrap items-center gap-4">
          <div className="inline-flex border border-[var(--border-stone)] bg-[var(--bg-surface)] text-xs font-medium">
            <button
              type="button"
              onClick={() => setViewMode("notice")}
              aria-pressed={viewMode === "notice"}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 ${
                viewMode === "notice"
                  ? "bg-[var(--text-ink)] text-[#fcfbf8]"
                  : "text-[var(--text-ink)] hover:bg-[var(--bg-stone)]"
              }`}
            >
              <Rows3 size={13} aria-hidden="true" />
              <span>Notice List</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode("card")}
              aria-pressed={viewMode === "card"}
              className={`inline-flex items-center gap-1.5 border-l border-[var(--border-stone)] px-3 py-1.5 ${
                viewMode === "card"
                  ? "bg-[var(--text-ink)] text-[#fcfbf8]"
                  : "text-[var(--text-ink)] hover:bg-[var(--bg-stone)]"
              }`}
            >
              <LayoutList size={13} aria-hidden="true" />
              <span>Detailed Cards</span>
            </button>
          </div>
        </div>
      </div>

      {/* Vacancy Results or Honest Empty State */}
      {result.vacancies.length > 0 ? (
        <>
          {viewMode === "notice" ? (
            <div className="border-t border-[var(--border-stone)]">
              {result.vacancies.map((vacancy) => {
                const pubMs = vacancy.published_at ? Date.parse(vacancy.published_at) : NaN;
                const isNew =
                  mountTimeMs !== null && Number.isFinite(pubMs) && mountTimeMs - pubMs < 14 * 86_400_000;
                return (
                  <VacancyCard
                    key={vacancy.id}
                    vacancy={vacancy}
                    variant="notice"
                    isNewNotice={isNew}
                  />
                );
              })}
            </div>
          ) : (
            <div className="space-y-4">
              {result.vacancies.map((vacancy) => (
                <VacancyCard key={vacancy.id} vacancy={vacancy} variant="card" />
              ))}
            </div>
          )}

          {result.totalPages > 1 ? (
            <nav
              aria-label="Pagination"
              className="flex items-center justify-between border-t border-[var(--border-stone)] pt-5"
            >
              <button
                type="button"
                disabled={result.page <= 1 || loading}
                onClick={() => void executeSearch({ page: result.page - 1 })}
                className="inline-flex items-center gap-1.5 border border-[var(--border-stone)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-medium text-[var(--text-ink)] disabled:opacity-40"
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
                className="inline-flex items-center gap-1.5 border border-[var(--border-stone)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-medium text-[var(--text-ink)] disabled:opacity-40"
              >
                <span>Next</span>
                <ChevronRight size={14} aria-hidden="true" />
              </button>
            </nav>
          ) : null}
        </>
      ) : (
        <div className="border-y border-[var(--border-stone)] bg-[var(--bg-surface)] px-6 py-12 sm:px-10 sm:py-14">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-widest text-[var(--accent-bronze)] uppercase">
                Editorial Verification Standard
              </p>
              <h2 className="mt-2 font-editorial text-2xl text-[var(--text-ink)] sm:text-3xl">
                No active vacancies published right now
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[var(--text-muted)]">
                By policy, <strong>akhiltj.in</strong> never scrapes third-party job boards without
                permission or invents sample listings. Verified museum calls, fellowships, and
                institutional opportunities appear in this ledger as soon as they are published from
                the Admin dashboard or approved from institutional submissions.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:flex-col lg:items-end">
              <Link
                href={ROUTES.employers}
                className="inline-flex min-h-[44px] items-center justify-center bg-[var(--text-ink)] px-6 py-2.5 text-xs font-medium text-[#fcfbf8] transition hover:bg-[var(--accent-forest)]"
              >
                Submit an Institutional Listing
              </Link>
              <div className="flex flex-wrap gap-5 text-xs">
                <Link
                  href={ROUTES.careersAccount}
                  className="font-medium text-[var(--text-ink)] underline decoration-[var(--accent-bronze)] underline-offset-4 hover:text-[var(--accent-bronze)]"
                >
                  Create Email Job Alert
                </Link>
                <Link
                  href={ROUTES.resources}
                  className="text-[var(--text-muted)] underline underline-offset-4 hover:text-[var(--text-ink)]"
                >
                  Read Career Guides
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
