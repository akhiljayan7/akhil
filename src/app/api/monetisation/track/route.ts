import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { z } from "zod";
import { getPublicEnv, isSupabaseConfigured } from "@/lib/env";
import { getServerEnv } from "@/lib/env.server";

const trackEventSchema = z.object({
  eventType: z.enum([
    "page_view",
    "vacancy_view",
    "apply_click",
    "cv_download",
    "letter_export",
    "ad_impression",
    "ad_click",
    "affiliate_click",
  ]),
  path: z.string().trim().max(200).optional(),
  entityId: z.string().uuid().optional(),
});

export async function POST(request: Request) {
  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON." }, { status: 400 });
  }

  const parsed = trackEventSchema.safeParse(raw);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: "Invalid event payload." }, { status: 400 });
  }

  if (!isSupabaseConfigured()) {
    return NextResponse.json({ ok: true, persisted: false });
  }

  const publicEnv = getPublicEnv();
  const serverEnv = getServerEnv();
  if (!publicEnv.NEXT_PUBLIC_SUPABASE_URL || !serverEnv.SUPABASE_SERVICE_ROLE_KEY) {
    return NextResponse.json({ ok: true, persisted: false });
  }

  const supabaseAdmin = createClient(
    publicEnv.NEXT_PUBLIC_SUPABASE_URL,
    serverEnv.SUPABASE_SERVICE_ROLE_KEY,
    { auth: { persistSession: false, autoRefreshToken: false } }
  );

  await supabaseAdmin.from("analytics_events").insert({
    event_type: parsed.data.eventType,
    path: parsed.data.path ?? null,
    entity_id: parsed.data.entityId ?? null,
  });

  return NextResponse.json({ ok: true, persisted: true });
}
