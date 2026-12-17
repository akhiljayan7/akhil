import type { MetadataRoute } from "next";
import { createClient } from "@supabase/supabase-js";
import { getPublicEnv, isSupabaseConfigured } from "@/lib/env";
import { PUBLIC_FEATURE_FLAGS } from "@/lib/feature-flags";
import { ROUTES, SITE_URL } from "@/lib/routes";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticPaths = [
    { path: ROUTES.home, priority: 1.0, changeFrequency: "weekly" as const },
    { path: ROUTES.portfolio, priority: 0.9, changeFrequency: "monthly" as const },
    { path: ROUTES.jobs, priority: 0.9, changeFrequency: "daily" as const },
    { path: ROUTES.cvBuilder, priority: 0.8, changeFrequency: "monthly" as const },
    { path: ROUTES.letterBuilder, priority: 0.8, changeFrequency: "monthly" as const },
    { path: ROUTES.resources, priority: 0.8, changeFrequency: "weekly" as const },
    { path: ROUTES.employers, priority: 0.7, changeFrequency: "monthly" as const },
    { path: ROUTES.disclosures, priority: 0.5, changeFrequency: "monthly" as const },
    ...(PUBLIC_FEATURE_FLAGS.showAcknowledgementsNavLink
      ? [{ path: ROUTES.acknowledgements, priority: 0.4, changeFrequency: "monthly" as const }]
      : []),
    { path: ROUTES.privacy, priority: 0.4, changeFrequency: "yearly" as const },
    { path: ROUTES.terms, priority: 0.4, changeFrequency: "yearly" as const },
  ];

  const now = new Date();
  const entries: MetadataRoute.Sitemap = staticPaths.map((item) => ({
    url: `${SITE_URL}${item.path === "/" ? "" : item.path}`,
    lastModified: now,
    changeFrequency: item.changeFrequency,
    priority: item.priority,
  }));

  if (isSupabaseConfigured()) {
    const env = getPublicEnv();
    if (env.NEXT_PUBLIC_SUPABASE_URL && env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
      try {
        const supabase = createClient(
          env.NEXT_PUBLIC_SUPABASE_URL,
          env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
          { auth: { persistSession: false, autoRefreshToken: false } }
        );
        const { data } = await supabase
          .from("vacancies")
          .select("slug, updated_at")
          .eq("status", "published")
          .order("published_at", { ascending: false })
          .limit(500);

        for (const row of data ?? []) {
          entries.push({
            url: `${SITE_URL}${ROUTES.jobs}/${row.slug}`,
            lastModified: row.updated_at ? new Date(row.updated_at) : undefined,
            changeFrequency: "weekly",
            priority: 0.7,
          });
        }
      } catch {
        // Fallback to static sitemap entries if transient DB error occurs
      }
    }
  }

  return entries;
}
