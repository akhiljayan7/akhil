import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { isSafeHttpUrl } from "@/lib/careers/validation";
import { getPublicEnv, isSupabaseConfigured } from "@/lib/env";
import { getServerEnv } from "@/lib/env.server";

export async function GET(
  _request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  const cleanSlug = slug.trim().toLowerCase();

  if (!cleanSlug || !/^[a-z0-9-]+$/.test(cleanSlug) || !isSupabaseConfigured()) {
    return NextResponse.json({ error: "Affiliate link not found." }, { status: 404 });
  }

  const publicEnv = getPublicEnv();
  const serverEnv = getServerEnv();
  const key = serverEnv.SUPABASE_SERVICE_ROLE_KEY || publicEnv.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!publicEnv.NEXT_PUBLIC_SUPABASE_URL || !key) {
    return NextResponse.json({ error: "Affiliate link not found." }, { status: 404 });
  }

  const supabase = createClient(publicEnv.NEXT_PUBLIC_SUPABASE_URL, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  const { data } = await supabase
    .from("affiliate_links")
    .select("id, destination_url, clicks, is_active")
    .eq("slug", cleanSlug)
    .eq("is_active", true)
    .maybeSingle();

  if (!data || !isSafeHttpUrl(data.destination_url)) {
    return NextResponse.json({ error: "Affiliate link not found." }, { status: 404 });
  }

  // Record click best-effort when service role is available
  if (serverEnv.SUPABASE_SERVICE_ROLE_KEY) {
    await Promise.all([
      supabase
        .from("affiliate_links")
        .update({ clicks: Number(data.clicks ?? 0) + 1 })
        .eq("id", data.id),
      supabase.from("analytics_events").insert({
        event_type: "affiliate_click",
        entity_id: data.id,
        path: `/go/${cleanSlug}`,
      }),
    ]);
  }

  return NextResponse.redirect(data.destination_url, {
    status: 302,
    headers: {
      "X-Robots-Tag": "noindex, nofollow",
      "Referrer-Policy": "no-referrer-when-downgrade",
      "Cache-Control": "no-store",
    },
  });
}
