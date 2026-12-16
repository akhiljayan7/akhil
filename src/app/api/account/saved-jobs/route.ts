import { NextResponse } from "next/server";
import { z } from "zod";
import { isSupabaseConfigured } from "@/lib/env";
import { createSupabaseServerClient } from "@/lib/supabase/server";

const savedJobMutationSchema = z.object({
  vacancyId: z.string().uuid("Valid vacancy ID required."),
  notes: z.string().trim().max(500).optional(),
});

async function requireCandidateClient() {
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
  const auth = await requireCandidateClient();
  if (!auth.ok) {
    return NextResponse.json({ error: auth.message }, { status: auth.status });
  }

  const { data, error } = await auth.supabase
    .from("saved_jobs")
    .select(
      `
      id,
      vacancy_id,
      notes,
      created_at,
      vacancies (
        id,
        slug,
        title,
        institution_name_override,
        country,
        opportunity_type,
        deadline_at,
        institutions ( name )
      )
    `
    )
    .eq("user_id", auth.user.id)
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ items: data ?? [] });
}

export async function POST(request: Request) {
  const auth = await requireCandidateClient();
  if (!auth.ok) {
    return NextResponse.json({ error: auth.message }, { status: auth.status });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = savedJobMutationSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid payload." },
      { status: 400 }
    );
  }

  const { data, error } = await auth.supabase
    .from("saved_jobs")
    .upsert(
      {
        user_id: auth.user.id,
        vacancy_id: parsed.data.vacancyId,
        notes: parsed.data.notes ?? null,
      },
      { onConflict: "user_id,vacancy_id" }
    )
    .select("*")
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  return NextResponse.json({ item: data }, { status: 201 });
}

export async function DELETE(request: Request) {
  const auth = await requireCandidateClient();
  if (!auth.ok) {
    return NextResponse.json({ error: auth.message }, { status: auth.status });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = savedJobMutationSchema.pick({ vacancyId: true }).safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Valid vacancyId required." }, { status: 400 });
  }

  const { error } = await auth.supabase
    .from("saved_jobs")
    .delete()
    .eq("user_id", auth.user.id)
    .eq("vacancy_id", parsed.data.vacancyId);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  return NextResponse.json({ ok: true });
}
