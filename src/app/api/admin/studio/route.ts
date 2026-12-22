import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { logAdminActivity, requireAdminApiContext } from "@/lib/security/admin-auth";
import { getSiteStudioConfig, siteStudioSchema } from "@/lib/studio/site-studio";

export async function GET() {
  const auth = await requireAdminApiContext();
  if (!auth.ok) {
    return NextResponse.json({ error: auth.message }, { status: auth.status });
  }

  const [studio, logsRes] = await Promise.all([
    getSiteStudioConfig(),
    auth.supabase
      .from("admin_activity_logs")
      .select("id, actor_email, action, entity_type, entity_id, created_at")
      .order("created_at", { ascending: false })
      .limit(20),
  ]);

  return NextResponse.json({
    studio,
    logs: logsRes.data ?? [],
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

  const parsed = siteStudioSchema.safeParse(raw);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid studio settings." },
      { status: 400 }
    );
  }

  const { error } = await auth.supabase.from("site_settings").upsert(
    {
      key: "site_studio",
      value_json: parsed.data,
      is_public: true,
      description: "Public studio configuration managed in Admin Dashboard",
    },
    { onConflict: "key" }
  );

  if (error) return NextResponse.json({ error: error.message }, { status: 400 });

  await logAdminActivity(auth.supabase, auth.ctx, {
    action: "studio.save",
    entityType: "site_settings",
  });

  revalidatePath("/");
  return NextResponse.json({ ok: true, studio: parsed.data });
}
