import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { z } from "zod";
import { safeHttpUrlSchema } from "@/lib/careers/validation";
import { logAdminActivity, requireAdminApiContext } from "@/lib/security/admin-auth";

const vacancyInputSchema = z.object({
  id: z.string().uuid().optional(),
  title: z.string().trim().min(3, "Title must be at least 3 characters.").max(180),
  institution_name_override: z.string().trim().min(2, "Institution name is required.").max(160),
  category_id: z.string().uuid("Select a valid category."),
  opportunity_type: z.enum([
    "job",
    "internship",
    "fellowship",
    "scholarship",
    "volunteering",
    "residency",
    "grant",
  ]),
  workplace_type: z.enum(["onsite", "hybrid", "remote"]),
  country: z.string().trim().min(2, "Country is required.").max(100),
  city: z.string().trim().max(100).nullable().optional(),
  salary_text: z.string().trim().max(140).nullable().optional(),
  deadline_at: z
    .string()
    .trim()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Use YYYY-MM-DD format.")
    .nullable()
    .optional(),
  is_rolling_deadline: z.boolean().default(false),
  official_apply_url: safeHttpUrlSchema,
  summary: z.string().trim().min(10, "Summary must be at least 10 characters.").max(600),
  description: z.string().trim().min(10, "Description must be at least 10 characters.").max(8000),
  status: z.enum(["draft", "published", "archived", "expired"]).default("published"),
});

const deleteSchema = z.object({ id: z.string().uuid() });

function makeSlug(title: string): string {
  const base = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
  return `${base || "opportunity"}-${crypto.randomUUID().slice(0, 6)}`;
}

export async function GET() {
  const auth = await requireAdminApiContext();
  if (!auth.ok) {
    return NextResponse.json({ error: auth.message }, { status: auth.status });
  }

  const [vacanciesRes, categoriesRes] = await Promise.all([
    auth.supabase
      .from("vacancies")
      .select(
        "id, slug, title, institution_name_override, category_id, opportunity_type, workplace_type, country, city, salary_text, deadline_at, is_rolling_deadline, official_apply_url, summary, description, status, published_at, created_at, updated_at"
      )
      .order("created_at", { ascending: false })
      .limit(100),
    auth.supabase
      .from("career_categories")
      .select("id, slug, name, sort_order, is_active")
      .eq("is_active", true)
      .order("sort_order", { ascending: true }),
  ]);

  return NextResponse.json({
    vacancies: vacanciesRes.data ?? [],
    categories: categoriesRes.data ?? [],
  });
}

export async function POST(request: Request) {
  const auth = await requireAdminApiContext();
  if (!auth.ok) {
    return NextResponse.json({ error: auth.message }, { status: auth.status });
  }

  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = vacancyInputSchema.safeParse(raw);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid job fields." },
      { status: 400 }
    );
  }

  const d = parsed.data;
  const nowIso = new Date().toISOString();

  if (d.id) {
    const { data, error } = await auth.supabase
      .from("vacancies")
      .update({
        title: d.title,
        institution_name_override: d.institution_name_override,
        category_id: d.category_id,
        opportunity_type: d.opportunity_type,
        workplace_type: d.workplace_type,
        country: d.country,
        city: d.city || null,
        salary_text: d.salary_text || null,
        deadline_at: d.deadline_at || null,
        is_rolling_deadline: d.is_rolling_deadline,
        official_apply_url: d.official_apply_url,
        summary: d.summary,
        description: d.description,
        status: d.status,
        published_at: d.status === "published" ? nowIso : null,
        updated_by: auth.ctx.userId,
      })
      .eq("id", d.id)
      .select()
      .single();

    if (error) return NextResponse.json({ error: error.message }, { status: 400 });

    await logAdminActivity(auth.supabase, auth.ctx, {
      action: "vacancy.update",
      entityType: "vacancies",
      entityId: d.id,
      metadata: { title: d.title, status: d.status },
    });

    revalidatePath("/jobs");
    return NextResponse.json({ vacancy: data });
  }

  const { data, error } = await auth.supabase
    .from("vacancies")
    .insert({
      slug: makeSlug(d.title),
      title: d.title,
      institution_name_override: d.institution_name_override,
      category_id: d.category_id,
      opportunity_type: d.opportunity_type,
      workplace_type: d.workplace_type,
      country: d.country,
      city: d.city || null,
      salary_text: d.salary_text || null,
      deadline_at: d.deadline_at || null,
      is_rolling_deadline: d.is_rolling_deadline,
      official_apply_url: d.official_apply_url,
      summary: d.summary,
      description: d.description,
      status: d.status,
      published_at: d.status === "published" ? nowIso : null,
      created_by: auth.ctx.userId,
      updated_by: auth.ctx.userId,
    })
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 400 });

  await logAdminActivity(auth.supabase, auth.ctx, {
    action: "vacancy.create",
    entityType: "vacancies",
    entityId: data?.id ?? null,
    metadata: { title: d.title, status: d.status },
  });

  revalidatePath("/jobs");
  return NextResponse.json({ vacancy: data }, { status: 201 });
}

export async function DELETE(request: Request) {
  const auth = await requireAdminApiContext();
  if (!auth.ok) {
    return NextResponse.json({ error: auth.message }, { status: auth.status });
  }

  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = deleteSchema.safeParse(raw);
  if (!parsed.success) {
    return NextResponse.json({ error: "Valid vacancy ID is required." }, { status: 400 });
  }

  const { error } = await auth.supabase.from("vacancies").delete().eq("id", parsed.data.id);
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });

  await logAdminActivity(auth.supabase, auth.ctx, {
    action: "vacancy.delete",
    entityType: "vacancies",
    entityId: parsed.data.id,
  });

  revalidatePath("/jobs");
  return NextResponse.json({ ok: true });
}
