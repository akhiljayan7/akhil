import { createClient } from "@supabase/supabase-js";
import { isSafeHttpUrl } from "@/lib/careers/validation";
import { getPublicEnv, isSupabaseConfigured } from "@/lib/env";

export interface MonetisationControls {
  adsenseEnabled: boolean;
  affiliatesEnabled: boolean;
  sponsoredListingsEnabled: boolean;
  paidCvReviewEnabled: boolean;
}

export const DEFAULT_MONETISATION_CONTROLS: MonetisationControls = {
  adsenseEnabled: false,
  affiliatesEnabled: false,
  sponsoredListingsEnabled: true,
  paidCvReviewEnabled: false,
};

export type AdPlacement =
  | "home_inline"
  | "trending_video"
  | "careers_top_banner"
  | "jobs_sidebar"
  | "jobs_in_feed"
  | "resources_inline"
  | "builder_footer";

export interface PublicAdvertisement {
  id: string;
  title: string;
  placement: AdPlacement;
  network: "adsense" | "direct" | "institutional_partner";
  sponsor_name: string | null;
  image_url: string | null;
  video_url: string | null;
  target_url: string | null;
  adsense_slot_id: string | null;
  disclosure_label: string;
}

export interface PublicAffiliateLink {
  id: string;
  slug: string;
  title: string;
  partner_name: string;
  category: string;
  destination_url: string;
  disclosure_text: string;
  description: string | null;
}

export function isValidAdSenseClientId(clientId: string | undefined): clientId is string {
  if (!clientId) return false;
  return /^ca-pub-\d{10,20}$/.test(clientId.trim());
}

export function formatAdsTxtRecord(clientId: string | undefined): string | null {
  if (!isValidAdSenseClientId(clientId)) return null;
  const pubId = clientId.replace(/^ca-/, "");
  return `google.com, ${pubId}, DIRECT, f08c47fec0942fa0\n`;
}

function getAnonClient() {
  const env = getPublicEnv();
  if (!env.NEXT_PUBLIC_SUPABASE_URL || !env.NEXT_PUBLIC_SUPABASE_ANON_KEY) return null;
  return createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.NEXT_PUBLIC_SUPABASE_ANON_KEY, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

export async function getMonetisationControls(): Promise<MonetisationControls> {
  if (!isSupabaseConfigured()) {
    const env = getPublicEnv();
    return {
      ...DEFAULT_MONETISATION_CONTROLS,
      adsenseEnabled: env.NEXT_PUBLIC_ENABLE_ADSENSE,
    };
  }

  const supabase = getAnonClient();
  if (!supabase) return DEFAULT_MONETISATION_CONTROLS;

  const { data } = await supabase
    .from("site_settings")
    .select("value_json")
    .eq("key", "monetisation_controls")
    .eq("is_public", true)
    .maybeSingle();

  const raw = (data?.value_json ?? {}) as Partial<MonetisationControls>;
  return {
    adsenseEnabled: Boolean(raw.adsenseEnabled),
    affiliatesEnabled: Boolean(raw.affiliatesEnabled),
    sponsoredListingsEnabled:
      raw.sponsoredListingsEnabled === undefined ? true : Boolean(raw.sponsoredListingsEnabled),
    paidCvReviewEnabled: Boolean(raw.paidCvReviewEnabled),
  };
}

export async function getActiveAdsForPlacement(
  placement: AdPlacement
): Promise<PublicAdvertisement[]> {
  if (!isSupabaseConfigured()) return [];
  const supabase = getAnonClient();
  if (!supabase) return [];

  const { data } = await supabase
    .from("advertisements")
    .select(
      "id, title, placement, network, sponsor_name, image_url, video_url, target_url, adsense_slot_id, disclosure_label"
    )
    .eq("placement", placement)
    .eq("is_active", true)
    .limit(3);

  return ((data ?? []) as PublicAdvertisement[]).filter(
    (ad) =>
      (!ad.target_url || isSafeHttpUrl(ad.target_url)) &&
      (!ad.image_url || isSafeHttpUrl(ad.image_url)) &&
      (!ad.video_url || isSafeHttpUrl(ad.video_url))
  );
}

export async function getActiveAffiliateLinks(): Promise<PublicAffiliateLink[]> {
  if (!isSupabaseConfigured()) return [];
  const supabase = getAnonClient();
  if (!supabase) return [];

  const { data } = await supabase
    .from("affiliate_links")
    .select(
      "id, slug, title, partner_name, category, destination_url, disclosure_text, description"
    )
    .eq("is_active", true)
    .order("updated_at", { ascending: false })
    .limit(24);

  return ((data ?? []) as PublicAffiliateLink[]).filter((item) =>
    isSafeHttpUrl(item.destination_url)
  );
}

export interface AtmosphereDefaults {
  defaultPalette: "monsoon" | "terracotta" | "winter" | "festival";
  defaultEffect: "rain" | "snow" | "petals" | "fireflies" | "mist" | "stars" | "breeze" | "off";
}

export const DEFAULT_ATMOSPHERE: AtmosphereDefaults = {
  defaultPalette: "monsoon",
  defaultEffect: "rain",
};

export async function getAtmosphereDefaults(): Promise<AtmosphereDefaults> {
  if (!isSupabaseConfigured()) return DEFAULT_ATMOSPHERE;
  try {
    const supabase = getAnonClient();
    if (!supabase) return DEFAULT_ATMOSPHERE;

    const { data } = await supabase
      .from("site_settings")
      .select("value_json")
      .eq("key", "atmosphere_defaults")
      .eq("is_public", true)
      .maybeSingle();

    const raw = (data?.value_json ?? {}) as Partial<AtmosphereDefaults>;
    const validPalette =
      raw.defaultPalette === "monsoon" ||
      raw.defaultPalette === "terracotta" ||
      raw.defaultPalette === "winter" ||
      raw.defaultPalette === "festival"
        ? raw.defaultPalette
        : DEFAULT_ATMOSPHERE.defaultPalette;

    const validEffect =
      raw.defaultEffect === "rain" ||
      raw.defaultEffect === "snow" ||
      raw.defaultEffect === "petals" ||
      raw.defaultEffect === "fireflies" ||
      raw.defaultEffect === "mist" ||
      raw.defaultEffect === "stars" ||
      raw.defaultEffect === "breeze" ||
      raw.defaultEffect === "off"
        ? raw.defaultEffect
        : DEFAULT_ATMOSPHERE.defaultEffect;

    return { defaultPalette: validPalette, defaultEffect: validEffect };
  } catch {
    return DEFAULT_ATMOSPHERE;
  }
}

export async function getSitePageContent(slug: string): Promise<{
  title: string | null;
  subtitle: string | null;
}> {
  if (!isSupabaseConfigured()) return { title: null, subtitle: null };
  try {
    const supabase = getAnonClient();
    if (!supabase) return { title: null, subtitle: null };

    const { data } = await supabase
      .from("site_pages")
      .select("title, subtitle, is_published")
      .eq("slug", slug)
      .eq("is_published", true)
      .maybeSingle();

    if (!data) return { title: null, subtitle: null };
    return {
      title: typeof data.title === "string" && data.title.trim() ? data.title.trim() : null,
      subtitle:
        typeof data.subtitle === "string" && data.subtitle.trim() ? data.subtitle.trim() : null,
    };
  } catch {
    return { title: null, subtitle: null };
  }
}
