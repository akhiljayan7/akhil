import { createClient } from "@supabase/supabase-js";
import { z } from "zod";
import { safeHttpUrlSchema } from "@/lib/careers/validation";
import { getPublicEnv, isSupabaseConfigured } from "@/lib/env";

export type StudioThemeId =
  | "higgsfield_dark"
  | "editorial_light"
  | "charcoal_gold"
  | "midnight_indigo";

export interface SiteStudioConfig {
  theme: StudioThemeId;
  accentColor: string;
  heroTitle: string;
  heroSubtitle: string;
  heroDescription: string;
  showPortfolioSection: boolean;
  showJobsPreviewSection: boolean;
  showVideoSection: boolean;
  showAudioSection: boolean;
  showContactSection: boolean;
  featuredVideoTitle: string;
  featuredVideoUrl: string;
  featuredVideoThumbnail: string;
  featuredAudioTitle: string;
  featuredAudioUrl: string;
  featuredAudioLicense: string;
}

export const DEFAULT_SITE_STUDIO: SiteStudioConfig = {
  theme: "higgsfield_dark",
  accentColor: "#d2ff00",
  heroTitle: "Akhil T J",
  heroSubtitle: "Museologist and heritage professional",
  heroDescription:
    "Museum planning, manuscript conservation, and exhibitions — alongside curated international heritage job listings.",
  showPortfolioSection: true,
  showJobsPreviewSection: true,
  showVideoSection: true,
  showAudioSection: true,
  showContactSection: true,
  featuredVideoTitle: "",
  featuredVideoUrl: "",
  featuredVideoThumbnail: "",
  featuredAudioTitle: "",
  featuredAudioUrl: "",
  featuredAudioLicense: "",
};

const optionalSafeUrl = z
  .union([safeHttpUrlSchema, z.literal("")])
  .optional()
  .default("");

export const siteStudioSchema = z.object({
  theme: z.enum(["higgsfield_dark", "editorial_light", "charcoal_gold", "midnight_indigo"]).default("higgsfield_dark"),
  accentColor: z
    .string()
    .trim()
    .regex(/^#[0-9a-fA-F]{6}$/, "Enter a valid 6-digit hex color.")
    .default("#d2ff00"),
  heroTitle: z.string().trim().min(2).max(90).default("Akhil T J"),
  heroSubtitle: z.string().trim().min(2).max(160).default("Museologist and heritage professional"),
  heroDescription: z.string().trim().min(10).max(400),
  showPortfolioSection: z.boolean().default(true),
  showJobsPreviewSection: z.boolean().default(true),
  showVideoSection: z.boolean().default(true),
  showAudioSection: z.boolean().default(true),
  showContactSection: z.boolean().default(true),
  featuredVideoTitle: z.string().trim().max(160).default(""),
  featuredVideoUrl: optionalSafeUrl,
  featuredVideoThumbnail: optionalSafeUrl,
  featuredAudioTitle: z.string().trim().max(160).default(""),
  featuredAudioUrl: optionalSafeUrl,
  featuredAudioLicense: z.string().trim().max(120).default(""),
});

export async function getSiteStudioConfig(): Promise<SiteStudioConfig> {
  if (!isSupabaseConfigured()) return DEFAULT_SITE_STUDIO;
  const env = getPublicEnv();
  if (!env.NEXT_PUBLIC_SUPABASE_URL || !env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    return DEFAULT_SITE_STUDIO;
  }

  try {
    const supabase = createClient(
      env.NEXT_PUBLIC_SUPABASE_URL,
      env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
      { auth: { persistSession: false, autoRefreshToken: false } }
    );
    const { data } = await supabase
      .from("site_settings")
      .select("value_json")
      .eq("key", "site_studio")
      .eq("is_public", true)
      .maybeSingle();

    const parsed = siteStudioSchema.safeParse({
      ...DEFAULT_SITE_STUDIO,
      ...((data?.value_json ?? {}) as Record<string, unknown>),
    });
    return parsed.success ? parsed.data : DEFAULT_SITE_STUDIO;
  } catch {
    return DEFAULT_SITE_STUDIO;
  }
}
