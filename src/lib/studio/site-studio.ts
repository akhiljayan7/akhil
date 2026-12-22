import { createClient } from "@supabase/supabase-js";
import { z } from "zod";
import { PROFILE } from "@/data/profile";
import { safeHttpUrlSchema } from "@/lib/careers/validation";
import { getPublicEnv, isSupabaseConfigured } from "@/lib/env";

export interface SiteStudioConfig {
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
  heroTitle: PROFILE.shortName,
  heroSubtitle: PROFILE.headline,
  heroDescription: PROFILE.summary,
  showPortfolioSection: true,
  showJobsPreviewSection: true,
  showVideoSection: false,
  showAudioSection: false,
  showContactSection: true,
  featuredVideoTitle: "",
  featuredVideoUrl: "",
  featuredVideoThumbnail: "",
  featuredAudioTitle: "",
  featuredAudioUrl: "",
  featuredAudioLicense: "",
};

const optionalSafeUrl = z.union([safeHttpUrlSchema, z.literal("")]).optional().default("");

export const siteStudioSchema = z.object({
  heroTitle: z.string().trim().min(2).max(90).default(PROFILE.shortName),
  heroSubtitle: z.string().trim().min(2).max(160).default(PROFILE.headline),
  heroDescription: z.string().trim().min(10).max(800).default(PROFILE.summary),
  showPortfolioSection: z.boolean().default(true),
  showJobsPreviewSection: z.boolean().default(true),
  showVideoSection: z.boolean().default(false),
  showAudioSection: z.boolean().default(false),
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

    if (!data?.value_json) return DEFAULT_SITE_STUDIO;

    const parsed = siteStudioSchema.safeParse({
      ...DEFAULT_SITE_STUDIO,
      ...(data.value_json as Record<string, unknown>),
    });
    return parsed.success ? parsed.data : DEFAULT_SITE_STUDIO;
  } catch {
    return DEFAULT_SITE_STUDIO;
  }
}
