import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { z } from "zod";
import {
  getPortfolioMedia,
  portfolioMediaItemSchema,
  type PortfolioMediaItem,
} from "@/lib/portfolio/media-repository";
import { logAdminActivity, requireAdminApiContext } from "@/lib/security/admin-auth";

const deleteSchema = z.object({ id: z.string().uuid() });

export async function GET() {
  const auth = await requireAdminApiContext();
  if (!auth.ok) {
    return NextResponse.json({ error: auth.message }, { status: auth.status });
  }
  const items = await getPortfolioMedia();
  return NextResponse.json({ items });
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

  const parsed = portfolioMediaItemSchema.safeParse(raw);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid portfolio photo fields." },
      { status: 400 }
    );
  }

  const existing = await getPortfolioMedia();
  const nextItem: PortfolioMediaItem = {
    id: parsed.data.id ?? crypto.randomUUID(),
    section: parsed.data.section,
    title: parsed.data.title,
    location: parsed.data.location || "",
    caption: parsed.data.caption || "",
    imageUrl: parsed.data.imageUrl,
    createdAt: parsed.data.createdAt || new Date().toISOString(),
  };

  const nextItems = [nextItem, ...existing.filter((item) => item.id !== nextItem.id)];

  const { error } = await auth.supabase.from("site_settings").upsert(
    {
      key: "portfolio_media",
      value_json: { items: nextItems },
      is_public: true,
      description: "Portfolio gallery photos managed in Admin Dashboard",
    },
    { onConflict: "key" }
  );

  if (error) return NextResponse.json({ error: error.message }, { status: 400 });

  await logAdminActivity(auth.supabase, auth.ctx, {
    action: "portfolio.media_save",
    entityType: "site_settings",
    metadata: { title: nextItem.title, section: nextItem.section },
  });

  revalidatePath("/portfolio");
  return NextResponse.json({ item: nextItem, items: nextItems }, { status: 201 });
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
    return NextResponse.json({ error: "Valid photo ID is required." }, { status: 400 });
  }

  const existing = await getPortfolioMedia();
  const nextItems = existing.filter((item) => item.id !== parsed.data.id);

  const { error } = await auth.supabase.from("site_settings").upsert(
    {
      key: "portfolio_media",
      value_json: { items: nextItems },
      is_public: true,
      description: "Portfolio gallery photos managed in Admin Dashboard",
    },
    { onConflict: "key" }
  );

  if (error) return NextResponse.json({ error: error.message }, { status: 400 });

  await logAdminActivity(auth.supabase, auth.ctx, {
    action: "portfolio.media_delete",
    entityType: "site_settings",
    entityId: parsed.data.id,
  });

  revalidatePath("/portfolio");
  return NextResponse.json({ ok: true, items: nextItems });
}
