import { createClient } from "@supabase/supabase-js";
import { z } from "zod";
import { getPublicEnv, isSupabaseConfigured } from "@/lib/env";

export type PortfolioMediaSection = "photography" | "exhibitions" | "assf" | "vazhachal";

export interface PortfolioMediaItem {
  id: string;
  section: PortfolioMediaSection;
  title: string;
  location: string;
  caption: string;
  imageUrl: string;
  createdAt: string;
}

export const portfolioMediaItemSchema = z.object({
  id: z.string().uuid().optional(),
  section: z.enum(["photography", "exhibitions", "assf", "vazhachal"]),
  title: z.string().trim().min(2, "Enter a photo title.").max(140),
  location: z.string().trim().max(120).optional().default(""),
  caption: z.string().trim().max(300).optional().default(""),
  imageUrl: z
    .string()
    .trim()
    .refine(
      (val) => {
        try {
          const parsed = new URL(val);
          return parsed.protocol === "https:" || parsed.protocol === "http:";
        } catch {
          return false;
        }
      },
      { message: "Provide a valid image URL or upload an image file." }
    ),
  createdAt: z.string().optional(),
});

export async function getPortfolioMedia(): Promise<PortfolioMediaItem[]> {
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
    const { data } = await supabase
      .from("site_settings")
      .select("value_json")
      .eq("key", "portfolio_media")
      .eq("is_public", true)
      .maybeSingle();

    const rawItems = (data?.value_json as { items?: unknown[] } | null)?.items;
    if (!Array.isArray(rawItems)) return [];

    const valid: PortfolioMediaItem[] = [];
    for (const raw of rawItems) {
      const parsed = portfolioMediaItemSchema.safeParse(raw);
      if (parsed.success && parsed.data.id) {
        valid.push({
          id: parsed.data.id,
          section: parsed.data.section,
          title: parsed.data.title,
          location: parsed.data.location || "",
          caption: parsed.data.caption || "",
          imageUrl: parsed.data.imageUrl,
          createdAt: parsed.data.createdAt || "",
        });
      }
    }
    return valid;
  } catch {
    return [];
  }
}
