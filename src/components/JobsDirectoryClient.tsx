"use client";

import { useMemo, useState } from "react";
import type { HeritageJobBoard } from "@/data/job-boards";
import { getDeadlineStatus, isSearchListingUrl } from "@/lib/careers/validation";
import type { PublicVacancyItem } from "@/lib/careers/vacancies-repository";

const REGIONS = ["All", "International", "India", "Europe & UK"] as const;
const SECTORS = ["All", "Museums", "Conservation", "Archaeology", "Archives & UN"] as const;

interface JobsDirectoryClientProps {
  boards: HeritageJobBoard[];
  vacancies?: PublicVacancyItem[];
}

export function JobsDirectoryClient({ boards, vacancies = [] }: JobsDirectoryClientProps) {
  const [query, setQuery] = useState("");
  const [region, setRegion] = useState<(typeof REGIONS)[number]>("All");
  const [sector, setSector] = useState<(typeof SECTORS)[number]>("All");

  const filteredVacancies = useMemo(() => {
    const q = query.trim().toLowerCase();
    return vacancies.filter((item) => {
      if (region === "India" && !item.country.toLowerCase().includes("india")) return false;
      if (
        region === "Europe & UK" &&
        !["united kingdom", "uk", "germany", "france", "europe", "netherlands", "italy", "austria"].some(
          (k) => item.country.toLowerCase().includes(k)
        )
      ) {
        return false;
      }
      if (sector !== "All") {
        const cat = item.categoryName.toLowerCase();
        if (sector === "Museums" && !cat.includes("museum")) return false;
        if (sector === "Conservation" && !cat.includes("conserv")) return false;
        if (sector === "Archaeology" && !cat.includes("archaeo")) return false;
        if (sector === "Archives & UN" && !cat.includes("archiv") && !cat.includes("librar")) {
          return false;
        }
      }
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.organisation.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.country.toLowerCase().includes(q) ||
        (item.city ?? "").toLowerCase().includes(q)
      );
    });
  }, [vacancies, query, region, sector]);

  const filteredBoards = useMemo(() => {
    const q = query.trim().toLowerCase();
    return boards.filter((board) => {
      if (region !== "All" && board.region !== region) return false;
      if (sector !== "All" && board.sector !== sector) return false;
      if (!q) return true;
      return (
        board.name.toLowerCase().includes(q) ||
        board.organisation.toLowerCase().includes(q) ||
        board.description.toLowerCase().includes(q) ||
        board.sector.toLowerCase().includes(q) ||
        board.region.toLowerCase().includes(q)
      );
    });
  }, [boards, query, region, sector]);

  function resetFilters() {
    setQuery("");
    setRegion("All");
    setSector("All");
  }

  return (
    <div className="space-y-8">
      {/* Controls */}
      <div className="studio-card rounded-2xl p-5 sm:p-6">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-5">
            <label
              htmlFor="portal-search"
              className="block text-sm font-medium text-[#4b5e53] sm:text-xs"
            >
              Search listings &amp; portals by organisation, role or keyword
            </label>
            <input
              id="portal-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="e.g. ICOM, conservation, India, UNESCO..."
              className="mt-2 h-12 w-full rounded-xl border border-[#111c16]/15 bg-[#faf7f2] px-4 text-base text-[#111c16] placeholder:text-[#718278] sm:h-11 sm:text-sm"
            />
          </div>

          <div className="lg:col-span-4">
            <p className="text-sm font-medium text-[#4b5e53] sm:text-xs">Region</p>
            <div className="mt-2 flex flex-wrap gap-2 sm:gap-1.5" role="group" aria-label="Filter by region">
              {REGIONS.map((item) => {
                const active = region === item;
                return (
                  <button
                    key={item}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setRegion(item)}
                    className={`min-h-11 rounded-full px-4 text-sm font-medium transition-colors sm:min-h-9 sm:px-3.5 sm:text-xs ${
                      active
                        ? "bg-[#14532d] text-[#faf7f2]"
                        : "border border-[#111c16]/15 bg-[#faf7f2] text-[#25362c] hover:border-[#14532d]/45 hover:text-[#14532d]"
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-3">
            <label
              htmlFor="sector-select"
              className="block text-sm font-medium text-[#4b5e53] sm:text-xs"
            >
              Discipline
            </label>
            <select
              id="sector-select"
              value={sector}
              onChange={(event) =>
                setSector(event.target.value as (typeof SECTORS)[number])
              }
              className="mt-2 h-12 w-full rounded-xl border border-[#111c16]/15 bg-[#faf7f2] px-3.5 text-base text-[#111c16] sm:h-11 sm:text-sm"
            >
              {SECTORS.map((item) => (
                <option key={item} value={item}>
                  {item === "All" ? "All disciplines" : item}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#111c16]/10 pt-4 text-sm text-[#4b5e53] sm:text-xs">
          <p>
            Showing {filteredBoards.length} of {boards.length} official portals
            {vacancies.length > 0 ? ` · ${filteredVacancies.length} posted listings` : ""}
          </p>
          {(query || region !== "All" || sector !== "All") && (
            <button
              type="button"
              onClick={resetFilters}
              className="font-semibold text-[#14532d] hover:underline"
            >
              Clear filters
            </button>
          )}
        </div>
      </div>

      {/* Admin-posted vacancies when available */}
      {filteredVacancies.length > 0 && (
        <section aria-label="Posted opportunities" className="space-y-4">
          <h2 className="text-xl font-semibold text-[#111c16]">Posted opportunities</h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {filteredVacancies.map((item) => {
              const deadline = getDeadlineStatus(item.deadlineAt, item.isRollingDeadline);
              const isSearch = isSearchListingUrl(item.officialApplyUrl);
              return (
                <article
                  key={item.id}
                  className="studio-card-hover flex flex-col justify-between rounded-2xl p-6"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-sm sm:text-xs">
                      <span className="rounded-full border border-[#111c16]/10 bg-[#faf7f2] px-2.5 py-1 text-[#4b5e53]">
                        {item.city ? `${item.city}, ` : ""}
                        {item.country} · {item.workplaceType}
                      </span>
                      <span className="font-semibold text-[#8a5e1a]">{item.categoryName}</span>
                    </div>

                    <h3 className="mt-4 text-lg font-semibold leading-snug text-[#111c16]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[#4b5e53]">{item.organisation}</p>
                    <p className="mt-3 text-base leading-relaxed text-[#25362c] sm:text-sm">
                      {item.summary}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#111c16]/10 pt-4">
                    <div className="text-xs text-[#4b5e53]">
                      <p>{deadline.label}</p>
                      {item.salaryText && (
                        <p className="mt-0.5 font-medium text-[#111c16]">{item.salaryText}</p>
                      )}
                    </div>
                    <a
                      href={item.officialApplyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#14532d] px-5 text-sm font-semibold text-[#faf7f2] hover:bg-[#0f3f22]"
                    >
                      {isSearch ? "View search page ↗" : "Apply on official site ↗"}
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}

      {/* Official Portals Grid */}
      {filteredBoards.length === 0 && filteredVacancies.length === 0 ? (
        <div className="studio-card rounded-2xl p-8 text-center">
          <p className="text-base font-medium text-[#111c16]">
            No listings or portals match these filters.
          </p>
          <p className="mt-2 text-sm text-[#4b5e53]">
            Reset your search or switch region/discipline filters to see all listings.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-5 inline-flex min-h-10 items-center justify-center rounded-full bg-[#14532d] px-5 text-xs font-semibold text-[#faf7f2] hover:bg-[#0f3f22]"
          >
            Clear filters
          </button>
        </div>
      ) : (
        filteredBoards.length > 0 && (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredBoards.map((board) => (
              <article
                key={board.id}
                className="studio-card-hover flex flex-col justify-between rounded-2xl p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-sm sm:text-xs">
                    <span className="rounded-full border border-[#111c16]/10 bg-[#faf7f2] px-2.5 py-1 text-[#4b5e53]">
                      {board.region}
                    </span>
                    <span className="font-semibold text-[#8a5e1a]">{board.sector}</span>
                  </div>

                  <h2 className="mt-4 text-lg font-semibold leading-snug text-[#111c16] sm:text-base">
                    {board.name}
                  </h2>
                  <p className="mt-1 text-sm font-medium text-[#4b5e53] sm:text-xs">
                    {board.organisation}
                  </p>
                  <p className="mt-3 text-base leading-relaxed text-[#25362c] sm:text-sm">
                    {board.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#111c16]/10 pt-4">
                  <a
                    href={board.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 w-full items-center justify-center rounded-full border border-[#14532d]/25 bg-[#faf7f2] px-5 py-2.5 text-sm font-semibold text-[#14532d] transition-colors hover:border-[#14532d] hover:bg-[#14532d] hover:text-[#faf7f2] sm:min-h-10 sm:w-auto sm:px-4 sm:py-2 sm:text-xs"
                  >
                    Visit portal ↗
                  </a>
                </div>
              </article>
            ))}
          </div>
        )
      )}
    </div>
  );
}
