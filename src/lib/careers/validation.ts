import { z } from "zod";
import type { OpportunityType, WorkplaceType } from "@/types/database";

export interface OpportunityTypeOption {
  value: OpportunityType;
  label: string;
  shortLabel: string;
  description: string;
}

export const OPPORTUNITY_TYPES: OpportunityTypeOption[] = [
  {
    value: "job",
    label: "Jobs & Curatorial Posts",
    shortLabel: "Job",
    description: "Permanent, fixed-term, and contract museum, archive, and heritage roles.",
  },
  {
    value: "internship",
    label: "Internships",
    shortLabel: "Internship",
    description: "Structured curatorial, conservation, collections, and research placements.",
  },
  {
    value: "fellowship",
    label: "Fellowships",
    shortLabel: "Fellowship",
    description: "Postgraduate, postdoctoral, and mid-career institutional fellowships.",
  },
  {
    value: "scholarship",
    label: "Scholarships",
    shortLabel: "Scholarship",
    description: "Funded MA, MSc, PhD, and conservation training programmes.",
  },
  {
    value: "volunteering",
    label: "Volunteering",
    shortLabel: "Volunteering",
    description: "Ethical museum, excavation, and community heritage volunteering.",
  },
  {
    value: "fsj",
    label: "FSJ Kultur (Voluntary Social Year)",
    shortLabel: "FSJ",
    description: "Freiwilliges Soziales Jahr in cultural institutions, museums, and memorials.",
  },
  {
    value: "bfd",
    label: "BFD (Federal Voluntary Service)",
    shortLabel: "BFD",
    description: "Bundesfreiwilligendienst placements in cultural heritage, libraries, and archives.",
  },
  {
    value: "residency",
    label: "Residencies",
    shortLabel: "Residency",
    description: "Curatorial, conservation, and research residencies.",
  },
  {
    value: "grant",
    label: "Grants & Travel Awards",
    shortLabel: "Grant",
    description: "Conference stipends, fieldwork grants, and conservation project funding.",
  },
];

export const WORKPLACE_OPTIONS: { value: WorkplaceType; label: string }[] = [
  { value: "onsite", label: "On-site" },
  { value: "hybrid", label: "Hybrid" },
  { value: "remote", label: "Remote" },
];

export function isSafeHttpUrl(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

export const safeHttpUrlSchema = z
  .string()
  .trim()
  .url("Please enter a valid URL starting with https:// or http://.")
  .refine(isSafeHttpUrl, "Only http:// and https:// URLs are permitted.");

export const employerSubmissionSchema = z
  .object({
    organisationName: z
      .string()
      .trim()
      .min(2, "Organisation or institution name must be at least 2 characters.")
      .max(160),
    contactName: z
      .string()
      .trim()
      .min(2, "Contact person name is required.")
      .max(120),
    contactEmail: z
      .string()
      .trim()
      .email("Please enter a valid institutional email address."),
    organisationWebsite: z
      .string()
      .trim()
      .optional()
      .or(z.literal(""))
      .refine((v) => !v || isSafeHttpUrl(v), "Enter a valid website URL (https://...)."),
    title: z
      .string()
      .trim()
      .min(4, "Role or opportunity title must be at least 4 characters.")
      .max(180),
    categorySlug: z.string().trim().min(1, "Please select a heritage discipline."),
    opportunityType: z.enum([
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
    workplaceType: z.enum(["onsite", "hybrid", "remote"]),
    country: z.string().trim().min(2, "Country is required.").max(100),
    city: z.string().trim().max(100).optional().or(z.literal("")),
    salaryText: z.string().trim().max(140).optional().or(z.literal("")),
    deadlineAt: z
      .string()
      .trim()
      .optional()
      .or(z.literal(""))
      .refine(
        (v) => !v || /^\d{4}-\d{2}-\d{2}$/.test(v),
        "Use YYYY-MM-DD date format or select Rolling deadline."
      ),
    isRollingDeadline: z.boolean().default(false),
    officialApplyUrl: safeHttpUrlSchema,
    description: z
      .string()
      .trim()
      .min(40, "Please provide a clear description of duties and eligibility (at least 40 characters).")
      .max(6000),
    wantsSponsoredUpgrade: z.boolean().default(false),
    confirmationAuthentic: z
      .boolean()
      .refine((val) => val === true, "You must confirm this is an authorised official listing."),
    websiteHoneypot: z.string().optional().default(""),
  })
  .refine((data) => data.isRollingDeadline || Boolean(data.deadlineAt), {
    message: "Provide an application deadline date or mark the listing as a rolling deadline.",
    path: ["deadlineAt"],
  });

export type EmployerSubmissionInput = z.infer<typeof employerSubmissionSchema>;

export interface DeadlineInfo {
  status: "rolling" | "urgent" | "active" | "expired";
  label: string;
  daysRemaining: number | null;
}

export function formatHumanDate(isoDate: string): string {
  const parsed = new Date(`${isoDate}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) {
    return isoDate;
  }
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(parsed);
}

export function isSearchListingUrl(rawUrl: string): boolean {
  const trimmed = rawUrl.trim();
  if (!trimmed) return false;
  try {
    const u = new URL(trimmed);
    const host = u.hostname.toLowerCase();
    const pathAndQuery = `${u.pathname}${u.search}`.toLowerCase();
    if (
      host.includes("indeed.") &&
      (pathAndQuery.includes("/l-") || pathAndQuery.includes("/jobs") || pathAndQuery.includes("q="))
    ) {
      return true;
    }
    if (
      host.includes("linkedin.com") &&
      (pathAndQuery.includes("/jobs/search") || pathAndQuery.includes("keywords="))
    ) {
      return true;
    }
    if (
      host.includes("google.") ||
      host.includes("naukri.") ||
      pathAndQuery.includes("/search?")
    ) {
      return true;
    }
    return false;
  } catch {
    return false;
  }
}

export function getDeadlineStatus(
  deadlineAt: string | null,
  isRolling: boolean,
  referenceDate: Date = new Date()
): DeadlineInfo {
  if (!deadlineAt) {
    return {
      status: "rolling",
      label: isRolling ? "Deadline not listed (rolling indicated)" : "Deadline not listed",
      daysRemaining: null,
    };
  }

  const parsed = new Date(`${deadlineAt}T23:59:59Z`);
  if (Number.isNaN(parsed.getTime())) {
    return { status: "rolling", label: deadlineAt, daysRemaining: null };
  }

  const humanDate = formatHumanDate(deadlineAt);

  const startOfTodayUtc = Date.UTC(
    referenceDate.getUTCFullYear(),
    referenceDate.getUTCMonth(),
    referenceDate.getUTCDate()
  );
  const diffDays = Math.ceil((parsed.getTime() - startOfTodayUtc) / 86_400_000) - 1;

  if (diffDays < 0) {
    return { status: "expired", label: `Closed on ${humanDate}`, daysRemaining: diffDays };
  }
  if (diffDays === 0) {
    return { status: "urgent", label: "Closes today", daysRemaining: 0 };
  }
  if (diffDays <= 14) {
    return {
      status: "urgent",
      label: `Closes in ${diffDays} day${diffDays === 1 ? "" : "s"} (${humanDate})`,
      daysRemaining: diffDays,
    };
  }
  return {
    status: "active",
    label: `Closes ${humanDate}`,
    daysRemaining: diffDays,
  };
}
