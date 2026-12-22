export type AppRole = "candidate" | "employer" | "moderator" | "admin" | "super_admin";

export type OpportunityType =
  | "job"
  | "internship"
  | "fellowship"
  | "scholarship"
  | "volunteering"
  | "residency"
  | "grant";

export type WorkplaceType = "onsite" | "hybrid" | "remote";

export type VacancyStatus = "draft" | "published" | "archived" | "expired";

export interface ProfileRow {
  id: string;
  email: string;
  full_name: string | null;
  role: AppRole;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface CareerCategoryRow {
  id: string;
  slug: string;
  name: string;
  description: string | null;
  sort_order: number;
  is_active: boolean;
}

export interface VacancyRow {
  id: string;
  slug: string;
  title: string;
  institution_name_override: string | null;
  category_id: string;
  opportunity_type: OpportunityType;
  workplace_type: WorkplaceType;
  country: string;
  city: string | null;
  salary_text: string | null;
  deadline_at: string | null;
  is_rolling_deadline: boolean;
  official_apply_url: string;
  summary: string;
  description: string;
  status: VacancyStatus;
  published_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface AdminActivityLogRow {
  id: string;
  actor_email: string | null;
  action: string;
  entity_type: string;
  entity_id: string | null;
  created_at: string;
}
