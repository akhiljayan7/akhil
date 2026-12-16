import { NextResponse } from "next/server";
import { z } from "zod";
import { isSupabaseConfigured } from "@/lib/env";
import { createSupabaseServerClient } from "@/lib/supabase/server";

const saveDocumentSchema = z.object({
  id: z.string().uuid().optional(),
  builderKind: z.enum(["cv", "letter"]),
  variant: z.enum([
    "academic_cv",
    "museum_cv",
    "conservation_cv",
    "european_cv",
    "cover_letter",
    "motivation_letter",
    "statement_of_purpose",
    "application_email",
  ]),
  title: z.string().trim().min(2).max(160),
  documentJson: z.record(z.unknown()),
});

const deleteSchema = z.object({
  id: z.string().uuid(),
});

async function requireAuthenticatedUser() {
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
  const auth = await requireAuthenticatedUser();
  if (!auth.ok) {
    return NextResponse.json({ error: auth.message }, { status: auth.status });
  }

  const { data, error } = await auth.supabase
    .from("user_cv_documents")
    .select("*")
    .eq("user_id", auth.user.id)
    .order("updated_at", { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  return NextResponse.json({ items: data ?? [] });
}

export async function POST(request: Request) {
  const auth = await requireAuthenticatedUser();
  if (!auth.ok) {
    return NextResponse.json({ error: auth.message }, { status: auth.status });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = saveDocumentSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid document payload." },
      { status: 400 }
    );
  }

  const payload = {
    user_id: auth.user.id,
    builder_kind: parsed.data.builderKind,
    variant: parsed.data.variant,
    title: parsed.data.title,
    document_json: parsed.data.documentJson,
  };

  const { data, error } = parsed.data.id
    ? await auth.supabase
        .from("user_cv_documents")
        .update(payload)
        .eq("id", parsed.data.id)
        .eq("user_id", auth.user.id)
        .select("*")
        .single()
    : await auth.supabase
        .from("user_cv_documents")
        .insert(payload)
        .select("*")
        .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
  return NextResponse.json({ item: data }, { status: parsed.data.id ? 200 : 201 });
}

export async function DELETE(request: Request) {
  const auth = await requireAuthenticatedUser();
  if (!auth.ok) {
    return NextResponse.json({ error: auth.message }, { status: auth.status });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = deleteSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Valid document id required." }, { status: 400 });
  }

  const { error } = await auth.supabase
    .from("user_cv_documents")
    .delete()
    .eq("id", parsed.data.id)
    .eq("user_id", auth.user.id);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
  return NextResponse.json({ ok: true });
}
