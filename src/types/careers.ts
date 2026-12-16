import type { OpportunityType, VacancyRow, WorkplaceType } from "./database";

export interface VacancySearchFilters {
  query?: string;
  categorySlug?: string;
  country?: string;
  opportunityType?: OpportunityType | "all";
  workplaceType?: WorkplaceType | "all";
  onlyActiveDeadlines?: boolean;
  sortBy?: "newest" | "deadline_soon" | "sponsored_first";
  page?: number;
  pageSize?: number;
}

export interface VacancyWithRelations extends VacancyRow {
  category_name?: string;
  category_slug?: string;
  institution_name?: string;
  institution_verified?: boolean;
}
