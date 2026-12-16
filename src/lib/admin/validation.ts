import { z } from "zod";
import { safeHttpUrlSchema } from "@/lib/careers/validation";

export const adminLoginSchema = z.object({
  email: z.string().trim().email("Enter your administrator email address."),
  password: z.string().min(1, "Password is required."),
});

export const vacancyAdminSchema = z.object({
  id: z.string().uuid().optional(),
  slug: z
    .string()
    .trim()
    .regex(/^[a-z0-9-]+$/, "Slug must contain lowercase letters, numbers, and hyphens.")
    .min(3)
    .max(160),
  title: z.string().trim().min(4).max(180),
  institution_id: z.string().uuid().nullable().optional(),
  institution_name_override: z.string().trim().max(160).nullable().optional(),
  category_id: z.string().uuid("Select a valid category."),
  opportunity_type: z.enum([
    "job",
    "internship",
    "fellowship",
    "scholarship",
    "volunteering",
    "fsj",
    "bfd",
    "residency",
    "grant",
  ]),
  employment_mode: z
    .enum(["full_time", "part_time", "contract", "project_based", "seasonal", "stipend", "unpaid"])
    .nullable()
    .optional(),
  workplace_type: z.enum(["onsite", "hybrid", "remote"]),
  country: z.string().trim().min(2).max(100),
  city: z.string().trim().max(100).nullable().optional(),
  region: z.string().trim().max(100).nullable().optional(),
  salary_text: z.string().trim().max(140).nullable().optional(),
  deadline_at: z
    .string()
    .trim()
    .regex(/^\d{4}-\d{2}-\d{2}$/)
    .nullable()
    .optional(),
  is_rolling_deadline: z.boolean().default(false),
  official_apply_url: safeHttpUrlSchema,
  source_attribution: z.string().trim().max(200).nullable().optional(),
  summary: z.string().trim().min(15).max(600),
  description: z.string().trim().min(30).max(10000),
  requirements: z.string().trim().max(4000).nullable().optional(),
  languages_required: z.array(z.string().trim().max(50)).default([]),
  experience_level: z
    .enum(["student", "early_career", "mid_career", "senior", "academic_research"])
    .nullable()
    .optional(),
  is_sponsored: z.boolean().default(false),
  sponsor_label: z.string().trim().max(80).nullable().optional(),
  status: z.enum(["draft", "published", "archived", "expired"]),
});

export const submissionDecisionSchema = z.object({
  id: z.string().uuid(),
  decision: z.enum(["approve", "reject", "under_review"]),
  reviewer_notes: z.string().trim().max(1000).optional(),
  publish_immediately: z.boolean().default(true),
  slug: z
    .string()
    .trim()
    .regex(/^[a-z0-9-]+$/)
    .optional(),
});

export const institutionAdminSchema = z.object({
  id: z.string().uuid().optional(),
  slug: z.string().trim().regex(/^[a-z0-9-]+$/).min(2).max(140),
  name: z.string().trim().min(2).max(160),
  institution_type: z.enum([
    "museum",
    "university",
    "research_institute",
    "conservation_lab",
    "archive",
    "library",
    "heritage_foundation",
    "ngo",
    "government",
    "creative_agency",
    "other",
  ]),
  country: z.string().trim().min(2).max(100),
  city: z.string().trim().max(100).nullable().optional(),
  website_url: safeHttpUrlSchema.nullable().optional().or(z.literal("")),
  description: z.string().trim().max(2000).nullable().optional(),
  is_verified: z.boolean().default(false),
});

export const userRoleChangeSchema = z.object({
  id: z.string().uuid(),
  role: z.enum(["candidate", "employer", "moderator", "admin", "super_admin"]),
  is_active: z.boolean(),
});

export const categoryAdminSchema = z.object({
  id: z.string().uuid().optional(),
  slug: z.string().trim().regex(/^[a-z0-9-]+$/).min(2).max(80),
  name: z.string().trim().min(2).max(80),
  description: z.string().trim().max(400).nullable().optional(),
  sort_order: z.coerce.number().int().min(0).max(999).default(0),
  is_active: z.boolean().default(true),
});

export const templateAdminSchema = z.object({
  id: z.string().uuid().optional(),
  slug: z.string().trim().regex(/^[a-z0-9-]+$/).min(2).max(80),
  name: z.string().trim().min(2).max(120),
  builder_kind: z.enum(["cv", "letter"]),
  variant: z.enum([
    "academic_cv",
    "museum_cv",
    "conservation_cv",
    "european_cv",
    "cover_letter",
    "motivation_letter",
    "statement_of_purpose",
    "application_email",
  ]),
  description: z.string().trim().min(5).max(500),
  is_premium: z.boolean().default(false),
  price_inr: z.coerce.number().int().min(0).default(0),
  price_usd: z.coerce.number().int().min(0).default(0),
  is_active: z.boolean().default(true),
});

export const advertisementAdminSchema = z.object({
  id: z.string().uuid().optional(),
  title: z.string().trim().min(2).max(140),
  placement: z.enum([
    "home_inline",
    "trending_video",
    "careers_top_banner",
    "jobs_sidebar",
    "jobs_in_feed",
    "resources_inline",
    "builder_footer",
  ]),
  network: z.enum(["adsense", "direct", "institutional_partner"]),
  sponsor_name: z.string().trim().max(140).nullable().optional(),
  image_url: safeHttpUrlSchema.nullable().optional().or(z.literal("")),
  video_url: safeHttpUrlSchema.nullable().optional().or(z.literal("")),
  target_url: safeHttpUrlSchema.nullable().optional().or(z.literal("")),
  adsense_slot_id: z.string().trim().max(64).nullable().optional(),
  disclosure_label: z.string().trim().min(3).max(80).default("Sponsored Advertisement"),
  is_active: z.boolean().default(false),
});

export const affiliateLinkAdminSchema = z.object({
  id: z.string().uuid().optional(),
  slug: z.string().trim().regex(/^[a-z0-9-]+$/).min(2).max(100),
  title: z.string().trim().min(3).max(140),
  partner_name: z.string().trim().min(2).max(120),
  category: z.string().trim().min(2).max(80),
  destination_url: safeHttpUrlSchema,
  disclosure_text: z.string().trim().min(10).max(240),
  description: z.string().trim().max(400).nullable().optional(),
  is_active: z.boolean().default(false),
});

export const sponsoredListingAdminSchema = z.object({
  id: z.string().uuid().optional(),
  vacancy_id: z.string().uuid(),
  package_name: z.string().trim().min(2).max(80),
  disclosure_badge: z.string().trim().min(3).max(60).default("Sponsored Opportunity"),
  amount_cents: z.coerce.number().int().min(0).default(0),
  currency: z.string().trim().length(3).default("USD"),
  payment_status: z.enum(["pending", "paid", "waived", "cancelled", "refunded"]),
  starts_at: z.string().min(10),
  ends_at: z.string().min(10),
  is_active: z.boolean().default(false),
});

export const sitePageAdminSchema = z.object({
  id: z.string().uuid().optional(),
  slug: z.string().trim().regex(/^[a-z0-9-]+$/).min(2).max(80),
  title: z.string().trim().min(2).max(160),
  subtitle: z.string().trim().max(300).nullable().optional(),
  seo_title: z.string().trim().max(160).nullable().optional(),
  seo_description: z.string().trim().max(320).nullable().optional(),
  is_published: z.boolean().default(true),
});

export const revenueEntryAdminSchema = z.object({
  stream: z.enum([
    "adsense",
    "affiliate",
    "sponsored_vacancy",
    "employer_promotion",
    "premium_cv_template",
    "paid_cv_review",
    "institutional_partnership",
  ]),
  description: z.string().trim().min(3).max(200),
  amount_cents: z.coerce.number().int().min(0),
  currency: z.string().trim().length(3).default("USD"),
  status: z.enum(["pending", "recorded", "paid_out", "refunded"]).default("recorded"),
});

export const siteSettingsAdminSchema = z.object({
  adsenseEnabled: z.boolean(),
  affiliatesEnabled: z.boolean(),
  sponsoredListingsEnabled: z.boolean(),
  paidCvReviewEnabled: z.boolean(),
  requireMfaForSuperAdmin: z.boolean(),
  defaultPalette: z.enum(["monsoon", "terracotta", "winter", "festival"]).optional(),
  defaultEffect: z.enum(["rain", "snow", "petals", "fireflies", "mist", "stars", "breeze", "off"]).optional(),
});
