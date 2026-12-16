import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { GET as getVacanciesApi } from "@/app/api/vacancies/route";
import { GET as getVacancyDetailApi } from "@/app/api/vacancies/[slug]/route";
import {
  filterAndSortVacancies,
  normalizeVacancySearchParams,
} from "@/lib/careers/vacancies-repository";
import type { VacancyWithRelations } from "@/types/careers";

const TEST_FIXTURES: VacancyWithRelations[] = [
  {
    id: "v-1",
    slug: "paper-conservation-fellowship-berlin",
    title: "Paper & Manuscript Conservation Fellowship",
    institution_id: null,
    institution_name: "Berlin Archival Lab",
    institution_name_override: "Berlin Archival Lab",
    institution_verified: true,
    category_id: "cat-cons",
    category_slug: "conservation",
    category_name: "Conservation",
    opportunity_type: "fellowship",
    employment_mode: "stipend",
    workplace_type: "onsite",
    country: "Germany",
    city: "Berlin",
    region: "Europe",
    salary_text: "EUR 1,800 / month",
    salary_min: 1800,
    salary_max: 1800,
    salary_currency: "EUR",
    deadline_at: "2026-12-22",
    is_rolling_deadline: false,
    official_apply_url: "https://example.org/berlin-fellowship",
    source_attribution: "Direct test fixture",
    summary: "Twelve-month preventive manuscript conservation placement.",
    description: "Work on rag paper and Islamic manuscript bindings.",
    requirements: "MA in Conservation",
    languages_required: ["English", "German"],
    experience_level: "early_career",
    is_sponsored: false,
    sponsor_label: null,
    status: "published",
    published_at: "2026-12-01T10:00:00Z",
    created_by: null,
    updated_by: null,
    created_at: "2026-12-01T10:00:00Z",
    updated_at: "2026-12-01T10:00:00Z",
  },
  {
    id: "v-2",
    slug: "fsj-kultur-regional-museum",
    title: "FSJ Kultur Exhibition & Visitor Engagement",
    institution_id: null,
    institution_name: "Regional Cultural Museum",
    institution_name_override: "Regional Cultural Museum",
    institution_verified: true,
    category_id: "cat-mus",
    category_slug: "museums",
    category_name: "Museums",
    opportunity_type: "fsj",
    employment_mode: "stipend",
    workplace_type: "onsite",
    country: "Germany",
    city: "Munich",
    region: "Europe",
    salary_text: "EUR 450 / month",
    salary_min: 450,
    salary_max: 450,
    salary_currency: "EUR",
    deadline_at: "2027-03-15",
    is_rolling_deadline: false,
    official_apply_url: "https://example.org/fsj-munich",
    source_attribution: "Direct test fixture",
    summary: "Voluntary cultural year supporting gallery interpretation.",
    description: "Assist curators and education teams.",
    requirements: null,
    languages_required: ["German"],
    experience_level: "student",
    is_sponsored: true,
    sponsor_label: "Sponsored Opportunity",
    status: "published",
    published_at: "2026-12-10T10:00:00Z",
    created_by: null,
    updated_by: null,
    created_at: "2026-12-10T10:00:00Z",
    updated_at: "2026-12-10T10:00:00Z",
  },
  {
    id: "v-3",
    slug: "expired-excavation-role",
    title: "Field Archaeology Assistant",
    institution_id: null,
    institution_name: "Pattanam Research Group",
    institution_name_override: "Pattanam Research Group",
    institution_verified: false,
    category_id: "cat-arch",
    category_slug: "archaeology",
    category_name: "Archaeology",
    opportunity_type: "internship",
    employment_mode: "project_based",
    workplace_type: "onsite",
    country: "India",
    city: "Ernakulam",
    region: "South Asia",
    salary_text: null,
    salary_min: null,
    salary_max: null,
    salary_currency: null,
    deadline_at: "2026-11-30",
    is_rolling_deadline: false,
    official_apply_url: "https://example.org/arch",
    source_attribution: null,
    summary: "Expired role for deadline filter testing.",
    description: "Post-excavation documentation.",
    requirements: null,
    languages_required: ["English", "Malayalam"],
    experience_level: "early_career",
    is_sponsored: false,
    sponsor_label: null,
    status: "published",
    published_at: "2026-11-01T10:00:00Z",
    created_by: null,
    updated_by: null,
    created_at: "2026-11-01T10:00:00Z",
    updated_at: "2026-11-01T10:00:00Z",
  },
  {
    id: "v-4",
    slug: "draft-unapproved-listing",
    title: "Unpublished Draft Role",
    institution_id: null,
    institution_name: "Secret Lab",
    institution_name_override: "Secret Lab",
    institution_verified: false,
    category_id: "cat-cons",
    category_slug: "conservation",
    category_name: "Conservation",
    opportunity_type: "job",
    employment_mode: "full_time",
    workplace_type: "remote",
    country: "United Kingdom",
    city: "London",
    region: "Europe",
    salary_text: null,
    salary_min: null,
    salary_max: null,
    salary_currency: null,
    deadline_at: null,
    is_rolling_deadline: true,
    official_apply_url: "https://example.org/draft",
    source_attribution: null,
    summary: "Must never appear in public search.",
    description: "Draft only.",
    requirements: null,
    languages_required: [],
    experience_level: null,
    is_sponsored: true,
    sponsor_label: null,
    status: "draft",
    published_at: null,
    created_by: null,
    updated_by: null,
    created_at: "2026-12-14T10:00:00Z",
    updated_at: "2026-12-14T10:00:00Z",
  },
];

describe("Stage 4 Vacancy Database, Search & Deadline Logic", () => {
  const refDate = new Date("2026-12-15T10:00:00Z");

  it("normalizes and clamps search query parameters safely", () => {
    const normalized = normalizeVacancySearchParams({
      q: "  manuscript conservation ",
      category: "conservation",
      page: "0",
      pageSize: "500",
    });
    expect(normalized.q).toBe("manuscript conservation");
    expect(normalized.category).toBe("conservation");
    expect(normalized.page).toBe(1);
    expect(normalized.pageSize).toBe(50);
  });

  it("never exposes draft vacancies and filters expired listings by default", () => {
    const params = normalizeVacancySearchParams({});
    const res = filterAndSortVacancies(TEST_FIXTURES, params, refDate);
    expect(res.items.map((v) => v.id)).toEqual(["v-2", "v-1"]); // sponsored first, draft & expired excluded
  });

  it("filters closing_14d deadlines, FSJ opportunities, and keyword tokens accurately", () => {
    const closingSoon = filterAndSortVacancies(
      TEST_FIXTURES,
      normalizeVacancySearchParams({ deadline: "closing_14d" }),
      refDate
    );
    expect(closingSoon.items.map((v) => v.id)).toEqual(["v-1"]);

    const fsjResults = filterAndSortVacancies(
      TEST_FIXTURES,
      normalizeVacancySearchParams({ type: "fsj", country: "germany" }),
      refDate
    );
    expect(fsjResults.items.map((v) => v.id)).toEqual(["v-2"]);

    const keywordResults = filterAndSortVacancies(
      TEST_FIXTURES,
      normalizeVacancySearchParams({ q: "manuscript rag" }),
      refDate
    );
    expect(keywordResults.items.map((v) => v.id)).toEqual(["v-1"]);
  });

  it("paginates and sorts by deadline_soon accurately", () => {
    const page1 = filterAndSortVacancies(
      TEST_FIXTURES,
      normalizeVacancySearchParams({ sort: "deadline_soon", page: "1", pageSize: "1" }),
      refDate
    );
    const page2 = filterAndSortVacancies(
      TEST_FIXTURES,
      normalizeVacancySearchParams({ sort: "deadline_soon", page: "2", pageSize: "1" }),
      refDate
    );
    expect(page1.total).toBe(2);
    expect(page1.totalPages).toBe(2);
    expect(page1.items[0]?.id).toBe("v-1"); // 2026-12-22 before 2027-03-15
    expect(page2.items[0]?.id).toBe("v-2");
  });

  it("serves GET /api/vacancies and returns 404 on unknown GET /api/vacancies/[slug]", async () => {
    const res = await getVacanciesApi(
      new Request("https://akhiltj.in/api/vacancies?category=conservation&deadline=closing_14d")
    );
    expect(res.status).toBe(200);
    const json = await res.json();
    expect(Array.isArray(json.vacancies)).toBe(true);
    expect(json.facets.categories).toHaveLength(8);

    const detailRes = await getVacancyDetailApi(
      new Request("https://akhiltj.in/api/vacancies/missing-slug"),
      { params: Promise.resolve({ slug: "missing-slug" }) }
    );
    expect(detailRes.status).toBe(404);
  });

  it("enforces SECURITY INVOKER and published-only predicates in SQL migration 0006", () => {
    const sql = readFileSync(
      path.resolve(process.cwd(), "supabase/migrations/0006_vacancy_search_functions.sql"),
      "utf8"
    );
    expect(sql).toContain("SECURITY INVOKER");
    expect(sql).toContain("SET search_path = public");
    expect(sql).toContain("websearch_to_tsquery");
    expect(sql).toContain("v.status = 'published'");
  });
});
