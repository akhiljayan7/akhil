import { createClient } from "@supabase/supabase-js";
import { z } from "zod";
import { HERITAGE_CAREER_CATEGORIES } from "@/data/career-categories";
import { getPublicEnv, isSupabaseConfigured } from "@/lib/env";
import type { VacancyWithRelations } from "@/types/careers";

export const vacancySearchParamsSchema = z.object({
  q: z.string().trim().max(160).optional().default("").catch(""),
  category: z.string().trim().max(80).optional().default("all").catch("all"),
  type: z.string().trim().max(40).optional().default("all").catch("all"),
  country: z.string().trim().max(100).optional().default("").catch(""),
  workplace: z.enum(["all", "onsite", "hybrid", "remote"]).optional().default("all").catch("all"),
  deadline: z
    .enum(["active", "closing_14d", "rolling", "all"])
    .optional()
    .default("active")
    .catch("active"),
  sort: z
    .enum(["sponsored_first", "deadline_soon", "newest", "relevance"])
    .optional()
    .default("sponsored_first")
    .catch("sponsored_first"),
  page: z.coerce
    .number()
    .finite()
    .transform((n) => Math.max(1, Math.min(200, Math.floor(n))))
    .catch(1),
  pageSize: z.coerce
    .number()
    .finite()
    .transform((n) => Math.max(1, Math.min(50, Math.floor(n))))
    .catch(20),
});

export type NormalizedVacancyQuery = z.infer<typeof vacancySearchParamsSchema>;

export interface VacancyFacets {
  countries: Array<{ country: string; total: number }>;
  opportunityTypes: Array<{ opportunity_type: string; total: number }>;
  categories: typeof HERITAGE_CAREER_CATEGORIES;
}

export interface VacancySearchResult {
  vacancies: VacancyWithRelations[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
  facets: VacancyFacets;
  source: "supabase" | "unconfigured";
}

export function normalizeVacancySearchParams(
  raw: Record<string, string | string[] | undefined>
): NormalizedVacancyQuery {
  const pick = (key: string) => {
    const val = raw[key];
    return typeof val === "string" ? val : Array.isArray(val) ? val[0] : undefined;
  };

  return vacancySearchParamsSchema.parse({
    q: pick("q"),
    category: pick("category") || "all",
    type: pick("type") || "all",
    country: pick("country"),
    workplace: pick("workplace") || "all",
    deadline: pick("deadline") || "active",
    sort: pick("sort") || "sponsored_first",
    page: pick("page") ?? 1,
    pageSize: pick("pageSize") ?? 20,
  });
}

export function filterAndSortVacancies(
  vacancies: VacancyWithRelations[],
  params: NormalizedVacancyQuery,
  referenceDate: Date = new Date()
): { items: VacancyWithRelations[]; total: number; totalPages: number } {
  const queryTokens = params.q
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean);
  const countryLower = params.country.trim().toLowerCase();
  const todayIso = referenceDate.toISOString().slice(0, 10);
  const plus14Iso = new Date(referenceDate.getTime() + 14 * 86_400_000)
    .toISOString()
    .slice(0, 10);

  const scored = vacancies
    .filter((v) => v.status === "published")
    .filter((v) => {
      if (params.category !== "all" && v.category_slug !== params.category) return false;
      if (params.type !== "all" && v.opportunity_type !== params.type) return false;
      if (params.workplace !== "all" && v.workplace_type !== params.workplace) return false;
      if (countryLower && !v.country.toLowerCase().includes(countryLower)) return false;

      if (params.deadline === "rolling") {
        if (!v.is_rolling_deadline) return false;
      } else if (params.deadline === "closing_14d") {
        if (
          v.is_rolling_deadline ||
          !v.deadline_at ||
          v.deadline_at < todayIso ||
          v.deadline_at > plus14Iso
        ) {
          return false;
        }
      } else if (params.deadline === "active") {
        if (!v.is_rolling_deadline && v.deadline_at && v.deadline_at < todayIso) {
          return false;
        }
      }

      if (queryTokens.length > 0) {
        const haystack = [
          v.title,
          v.institution_name,
          v.institution_name_override,
          v.country,
          v.city,
          v.category_name,
          v.summary,
          v.description,
          v.requirements,
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();

        for (const token of queryTokens) {
          if (!haystack.includes(token)) return false;
        }
      }

      return true;
    })
    .map((v) => {
      let score = 0;
      if (queryTokens.length > 0) {
        const titleLower = v.title.toLowerCase();
        for (const token of queryTokens) {
          if (titleLower.includes(token)) score += 3;
          else score += 1;
        }
      }
      return { vacancy: v, score };
    });

  scored.sort((a, b) => {
    if (params.sort === "sponsored_first" && a.vacancy.is_sponsored !== b.vacancy.is_sponsored) {
      return a.vacancy.is_sponsored ? -1 : 1;
    }
    if (params.sort === "relevance" && a.score !== b.score) {
      return b.score - a.score;
    }
    if (params.sort === "deadline_soon") {
      if (a.vacancy.is_rolling_deadline !== b.vacancy.is_rolling_deadline) {
        return a.vacancy.is_rolling_deadline ? 1 : -1;
      }
      const da = a.vacancy.deadline_at ?? "9999-12-31";
      const db = b.vacancy.deadline_at ?? "9999-12-31";
      const cmp = da.localeCompare(db);
      if (cmp !== 0) return cmp;
    }
    return (b.vacancy.published_at ?? b.vacancy.created_at).localeCompare(
      a.vacancy.published_at ?? a.vacancy.created_at
    );
  });

  const total = scored.length;
  const totalPages = Math.max(1, Math.ceil(total / params.pageSize));
  const safePage = Math.min(params.page, totalPages);
  const start = (safePage - 1) * params.pageSize;

  return {
    items: scored.slice(start, start + params.pageSize).map((x) => x.vacancy),
    total,
    totalPages,
  };
}

function getAnonSupabaseClient() {
  const env = getPublicEnv();
  if (!env.NEXT_PUBLIC_SUPABASE_URL || !env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    return null;
  }
  return createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.NEXT_PUBLIC_SUPABASE_ANON_KEY, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

export async function searchVacancies(
  params: NormalizedVacancyQuery
): Promise<VacancySearchResult> {
  if (!isSupabaseConfigured()) {
    return {
      vacancies: [],
      total: 0,
      page: params.page,
      pageSize: params.pageSize,
      totalPages: 1,
      facets: {
        countries: [],
        opportunityTypes: [],
        categories: HERITAGE_CAREER_CATEGORIES,
      },
      source: "unconfigured",
    };
  }

  const supabase = getAnonSupabaseClient();
  if (!supabase) {
    return {
      vacancies: [],
      total: 0,
      page: params.page,
      pageSize: params.pageSize,
      totalPages: 1,
      facets: {
        countries: [],
        opportunityTypes: [],
        categories: HERITAGE_CAREER_CATEGORIES,
      },
      source: "unconfigured",
    };
  }

  try {
    const offset = (params.page - 1) * params.pageSize;
    const [searchRes, facetsRes] = await Promise.all([
      supabase.rpc("search_published_vacancies", {
        p_query: params.q || null,
        p_category_slug: params.category,
        p_opportunity_type: params.type,
        p_country: params.country || null,
        p_workplace_type: params.workplace,
        p_deadline_mode: params.deadline,
        p_sort_by: params.sort,
        p_limit: params.pageSize,
        p_offset: offset,
      }),
      supabase.rpc("get_published_vacancy_facets"),
    ]);

    if (searchRes.error) {
      throw new Error(`Vacancy search failed: ${searchRes.error.message}`);
    }

    const rows = (searchRes.data ?? []) as Array<VacancyWithRelations & { total_count?: number }>;
    const total = rows.length > 0 ? Number(rows[0]?.total_count ?? rows.length) : 0;
    const totalPages = Math.max(1, Math.ceil(total / params.pageSize));
    const facetsRaw = (facetsRes.data ?? {}) as {
      countries?: Array<{ country: string; total: number }>;
      opportunity_types?: Array<{ opportunity_type: string; total: number }>;
    };

    return {
      vacancies: rows,
      total,
      page: params.page,
      pageSize: params.pageSize,
      totalPages,
      facets: {
        countries: facetsRaw.countries ?? [],
        opportunityTypes: facetsRaw.opportunity_types ?? [],
        categories: HERITAGE_CAREER_CATEGORIES,
      },
      source: "supabase",
    };
  } catch {
    return {
      vacancies: [],
      total: 0,
      page: params.page,
      pageSize: params.pageSize,
      totalPages: 1,
      facets: {
        countries: [],
        opportunityTypes: [],
        categories: HERITAGE_CAREER_CATEGORIES,
      },
      source: "unconfigured",
    };
  }
}

export async function getPublishedVacancyBySlug(
  slug: string
): Promise<VacancyWithRelations | null> {
  const cleanSlug = slug.trim();
  if (!cleanSlug || !isSupabaseConfigured()) return null;

  const supabase = getAnonSupabaseClient();
  if (!supabase) return null;

  try {
    const { data, error } = await supabase
      .from("vacancies")
      .select(
        `
        *,
        career_categories ( slug, name ),
        institutions ( name, is_verified, website_url )
      `
      )
      .eq("slug", cleanSlug)
      .eq("status", "published")
      .maybeSingle();

    if (error || !data) return null;

    const category = data.career_categories as { slug?: string; name?: string } | null;
    const institution = data.institutions as {
      name?: string;
      is_verified?: boolean;
    } | null;

    return {
      ...(data as VacancyWithRelations),
      category_slug: category?.slug,
      category_name: category?.name,
      institution_name: institution?.name ?? data.institution_name_override ?? undefined,
      institution_verified: institution?.is_verified ?? false,
    };
  } catch {
    return null;
  }
}
