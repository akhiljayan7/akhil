export type AppRole = "candidate" | "employer" | "moderator" | "admin" | "super_admin";

export type OpportunityType =
  | "job"
  | "internship"
  | "fellowship"
  | "scholarship"
  | "volunteering"
  | "fsj"
  | "bfd"
  | "residency"
  | "grant";

export type WorkplaceType = "onsite" | "hybrid" | "remote";

export type VacancyStatus = "draft" | "published" | "archived" | "expired";

export type SubmissionStatus = "pending" | "under_review" | "approved" | "rejected";

export type BuilderKind = "cv" | "letter";

export type BuilderVariant =
  | "academic_cv"
  | "museum_cv"
  | "conservation_cv"
  | "european_cv"
  | "cover_letter"
  | "motivation_letter"
  | "statement_of_purpose"
  | "application_email";

export type RevenueStream =
  | "adsense"
  | "affiliate"
  | "sponsored_vacancy"
  | "employer_promotion"
  | "premium_cv_template"
  | "paid_cv_review"
  | "institutional_partnership";

export interface ProfileRow {
  id: string;
  email: string;
  full_name: string | null;
  avatar_url: string | null;
  role: AppRole;
  is_active: boolean;
  country: string | null;
  organisation: string | null;
  bio: string | null;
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
  created_at: string;
  updated_at: string;
}

export interface InstitutionRow {
  id: string;
  slug: string;
  name: string;
  institution_type:
    | "museum"
    | "university"
    | "research_institute"
    | "conservation_lab"
    | "archive"
    | "library"
    | "heritage_foundation"
    | "ngo"
    | "government"
    | "creative_agency"
    | "other";
  country: string;
  city: string | null;
  website_url: string | null;
  logo_url: string | null;
  description: string | null;
  is_verified: boolean;
  created_by: string | null;
  created_at: string;
  updated_at: string;
}

export interface VacancyRow {
  id: string;
  slug: string;
  title: string;
  institution_id: string | null;
  institution_name_override: string | null;
  category_id: string;
  opportunity_type: OpportunityType;
  employment_mode:
    | "full_time"
    | "part_time"
    | "contract"
    | "project_based"
    | "seasonal"
    | "stipend"
    | "unpaid"
    | null;
  workplace_type: WorkplaceType;
  country: string;
  city: string | null;
  region: string | null;
  salary_text: string | null;
  salary_min: number | null;
  salary_max: number | null;
  salary_currency: string | null;
  deadline_at: string | null;
  is_rolling_deadline: boolean;
  official_apply_url: string;
  source_attribution: string | null;
  summary: string;
  description: string;
  requirements: string | null;
  languages_required: string[];
  experience_level:
    | "student"
    | "early_career"
    | "mid_career"
    | "senior"
    | "academic_research"
    | null;
  is_sponsored: boolean;
  sponsor_label: string | null;
  status: VacancyStatus;
  published_at: string | null;
  created_by: string | null;
  updated_by: string | null;
  created_at: string;
  updated_at: string;
}

export interface EmployerSubmissionRow {
  id: string;
  submitted_by: string | null;
  organisation_name: string;
  contact_name: string;
  contact_email: string;
  organisation_website: string | null;
  title: string;
  category_id: string | null;
  opportunity_type: OpportunityType;
  workplace_type: WorkplaceType;
  country: string;
  city: string | null;
  salary_text: string | null;
  deadline_at: string | null;
  is_rolling_deadline: boolean;
  official_apply_url: string;
  description: string;
  wants_sponsored_upgrade: boolean;
  confirmation_authentic: boolean;
  status: SubmissionStatus;
  reviewer_id: string | null;
  reviewer_notes: string | null;
  published_vacancy_id: string | null;
  reviewed_at: string | null;
  created_at: string;
  updated_at: string;
}
