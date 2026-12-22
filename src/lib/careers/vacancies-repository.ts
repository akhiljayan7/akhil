import { createClient } from "@supabase/supabase-js";
import { getPublicEnv, isSupabaseConfigured } from "@/lib/env";
import type { OpportunityType, VacancyStatus, WorkplaceType } from "@/types/database";

export interface PublicVacancyItem {
  id: string;
  slug: string;
  title: string;
  organisation: string;
  categoryName: string;
  opportunityType: OpportunityType;
  workplaceType: WorkplaceType;
  country: string;
  city: string | null;
  salaryText: string | null;
  deadlineAt: string | null;
  isRollingDeadline: boolean;
  officialApplyUrl: string;
  summary: string;
  status: VacancyStatus;
}

interface VacancyJoinRow {
  id: string;
  slug: string;
  title: string;
  institution_name_override: string | null;
  opportunity_type: OpportunityType;
  workplace_type: WorkplaceType;
  country: string;
  city: string | null;
  salary_text: string | null;
  deadline_at: string | null;
  is_rolling_deadline: boolean;
  official_apply_url: string;
  summary: string;
  status: VacancyStatus;
  career_categories: { name: string } | { name: string }[] | null;
}

function normalizeCategoryName(
  cat: { name: string } | { name: string }[] | null | undefined
): string {
  if (!cat) return "Heritage";
  if (Array.isArray(cat)) return cat[0]?.name ?? "Heritage";
  return cat.name ?? "Heritage";
}

export async function getPublishedVacancies(): Promise<PublicVacancyItem[]> {
  if (!isSupabaseConfigured()) return [];
  const env = getPublicEnv();
  if (!env.NEXT_PUBLIC_SUPABASE_URL || !env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    return [];
  }

  try {
    const supabase = createClient(
      env.NEXT_PUBLIC_SUPABASE_URL,
      env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
      { auth: { persistSession: false, autoRefreshToken: false } }
    );

    const { data, error } = await supabase
      .from("vacancies")
      .select(
        "id, slug, title, institution_name_override, opportunity_type, workplace_type, country, city, salary_text, deadline_at, is_rolling_deadline, official_apply_url, summary, status, career_categories(name)"
      )
      .eq("status", "published")
      .order("published_at", { ascending: false })
      .order("created_at", { ascending: false })
      .limit(50);

    if (error || !Array.isArray(data)) return [];

    return (data as unknown as VacancyJoinRow[]).map((row) => ({
      id: row.id,
      slug: row.slug,
      title: row.title,
      organisation: row.institution_name_override || "Heritage Institution",
      categoryName: normalizeCategoryName(row.career_categories),
      opportunityType: row.opportunity_type,
      workplaceType: row.workplace_type,
      country: row.country,
      city: row.city,
      salaryText: row.salary_text,
      deadlineAt: row.deadline_at,
      isRollingDeadline: row.is_rolling_deadline,
      officialApplyUrl: row.official_apply_url,
      summary: row.summary,
      status: row.status,
    }));
  } catch {
    return [];
  }
}
