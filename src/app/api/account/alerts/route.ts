import { NextResponse } from "next/server";
import { z } from "zod";
import { isSupabaseConfigured } from "@/lib/env";
import { createSupabaseServerClient } from "@/lib/supabase/server";

const jobAlertSchema = z.object({
  id: z.string().uuid().optional(),
  name: z.string().trim().min(2, "Alert name is required.").max(120),
  keywords: z.string().trim().max(160).optional().default(""),
  categorySlugs: z.array(z.string().trim().max(80)).default([]),
  opportunityTypes: z.array(z.string().trim().max(40)).default([]),
  countries: z.array(z.string().trim().max(100)).default([]),
  frequency: z.enum(["daily", "weekly"]).default("weekly"),
  isActive: z.boolean().default(true),
});

const deleteAlertSchema = z.object({
  id: z.string().uuid(),
});

async function requireUser() {
  if (!isSupabaseConfigured()) {
    return { ok: false as const, status: 503, message: "Database not configured." };
  }
  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return { ok: false as const, status: 503, message: "Supabase unavailable." };
  }
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return { ok: false as const, status: 401, message: "Sign in required." };
  }
  return { ok: true as const, supabase, user };
}

export async function GET() {
  const auth = await requireUser();
  if (!auth.ok) {
    return NextResponse.json({ error: auth.message }, { status: auth.status });
  }

  const { data, error } = await auth.supabase
    .from("job_alerts")
    .select("*")
    .eq("user_id", auth.user.id)
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  return NextResponse.json({ items: data ?? [] });
}

export async function POST(request: Request) {
  const auth = await requireUser();
  if (!auth.ok) {
    return NextResponse.json({ error: auth.message }, { status: auth.status });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = jobAlertSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid alert parameters." },
      { status: 400 }
    );
  }

  const payload = {
    user_id: auth.user.id,
    name: parsed.data.name,
    keywords: parsed.data.keywords || null,
    category_slugs: parsed.data.categorySlugs,
    opportunity_types: parsed.data.opportunityTypes,
    countries: parsed.data.countries,
    frequency: parsed.data.frequency,
    is_active: parsed.data.isActive,
  };

  const { data, error } = parsed.data.id
    ? await auth.supabase
        .from("job_alerts")
        .update(payload)
        .eq("id", parsed.data.id)
        .eq("user_id", auth.user.id)
        .select("*")
        .single()
    : await auth.supabase.from("job_alerts").insert(payload).select("*").single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
  return NextResponse.json({ item: data }, { status: parsed.data.id ? 200 : 201 });
}

export async function DELETE(request: Request) {
  const auth = await requireUser();
  if (!auth.ok) {
    return NextResponse.json({ error: auth.message }, { status: auth.status });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = deleteAlertSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Valid alert id required." }, { status: 400 });
  }

  const { error } = await auth.supabase
    .from("job_alerts")
    .delete()
    .eq("id", parsed.data.id)
    .eq("user_id", auth.user.id);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
  return NextResponse.json({ ok: true });
}
