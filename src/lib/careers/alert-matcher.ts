import type { VacancyWithRelations } from "@/types/careers";

export interface JobAlertCriterion {
  id: string;
  user_id: string;
  name: string;
  keywords: string | null;
  category_slugs: string[];
  opportunity_types: string[];
  countries: string[];
  frequency: "daily" | "weekly";
  is_active: boolean;
  last_sent_at: string | null;
}

export function matchVacanciesForAlert(
  alert: JobAlertCriterion,
  vacancies: VacancyWithRelations[]
): VacancyWithRelations[] {
  if (!alert.is_active) return [];

  const keywordTokens = (alert.keywords ?? "")
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean);
  const countryFilters = alert.countries.map((c) => c.trim().toLowerCase()).filter(Boolean);

  return vacancies.filter((v) => {
    if (v.status !== "published") return false;
    if (alert.last_sent_at && v.published_at && v.published_at <= alert.last_sent_at) {
      return false;
    }

    if (
      alert.category_slugs.length > 0 &&
      (!v.category_slug || !alert.category_slugs.includes(v.category_slug))
    ) {
      return false;
    }

    if (
      alert.opportunity_types.length > 0 &&
      !alert.opportunity_types.includes(v.opportunity_type)
    ) {
      return false;
    }

    if (
      countryFilters.length > 0 &&
      !countryFilters.some((cf) => v.country.toLowerCase().includes(cf))
    ) {
      return false;
    }

    if (keywordTokens.length > 0) {
      const text = `${v.title} ${v.summary} ${v.description} ${v.institution_name ?? ""}`.toLowerCase();
      if (!keywordTokens.every((tok) => text.includes(tok))) {
        return false;
      }
    }

    return true;
  });
}
