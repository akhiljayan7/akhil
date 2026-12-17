import { NextResponse } from "next/server";
import { logAdminActivity, requireAdminApiContext } from "@/lib/security/admin-auth";

const ALLOWED_TYPES = new Set(["image/jpeg", "image/png", "image/webp", "image/avif"]);
const MAX_BYTES = 8 * 1024 * 1024;

export async function POST(request: Request) {
  const auth = await requireAdminApiContext("pages");
  if (!auth.ok) {
    return NextResponse.json({ error: auth.message }, { status: auth.status });
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json({ error: "Invalid multipart form request." }, { status: 400 });
  }

  const file = formData.get("file");
  if (!(file instanceof File) || file.size === 0) {
    return NextResponse.json({ error: "Choose an image file to upload." }, { status: 400 });
  }
  if (!ALLOWED_TYPES.has(file.type)) {
    return NextResponse.json(
      { error: "Only JPG, PNG, WebP, or AVIF images are supported." },
      { status: 400 }
    );
  }
  if (file.size > MAX_BYTES) {
    return NextResponse.json({ error: "Image file must be 8 MB or smaller." }, { status: 400 });
  }

  const ext = file.name.split(".").pop()?.toLowerCase().replace(/[^a-z0-9]/g, "") || "jpg";
  const baseName = file.name
    .replace(/\.[^.]+$/, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40);
  const objectPath = `portfolio/${Date.now()}-${baseName || "photo"}.${ext}`;

  const arrayBuffer = await file.arrayBuffer();
  const { error: uploadError } = await auth.supabase.storage
    .from("public-assets")
    .upload(objectPath, new Uint8Array(arrayBuffer), {
      contentType: file.type,
      cacheControl: "31536000",
      upsert: false,
    });

  if (uploadError) {
    return NextResponse.json({ error: uploadError.message }, { status: 500 });
  }

  const { data: pubData } = auth.supabase.storage.from("public-assets").getPublicUrl(objectPath);

  await logAdminActivity(auth.supabase, auth.ctx, {
    action: "portfolio.photo_upload",
    entityType: "storage.objects",
    metadata: { path: objectPath },
  });

  return NextResponse.json({ url: pubData.publicUrl }, { status: 201 });
}
