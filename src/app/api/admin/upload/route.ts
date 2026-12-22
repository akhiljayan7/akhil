import { NextResponse } from "next/server";
import { logAdminActivity, requireAdminApiContext } from "@/lib/security/admin-auth";

const IMAGE_TYPES = new Set(["image/jpeg", "image/png", "image/webp", "image/avif"]);
const VIDEO_TYPES = new Set(["video/mp4", "video/webm", "video/quicktime"]);
const AUDIO_TYPES = new Set([
  "audio/mpeg",
  "audio/mp3",
  "audio/wav",
  "audio/x-wav",
  "audio/ogg",
  "audio/mp4",
  "audio/aac",
  "audio/x-m4a",
]);

const MAX_IMAGE_BYTES = 10 * 1024 * 1024;
const MAX_VIDEO_BYTES = 45 * 1024 * 1024;
const MAX_AUDIO_BYTES = 20 * 1024 * 1024;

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
    return NextResponse.json({ error: "Choose an image, video, or audio file to upload." }, { status: 400 });
  }

  let folder = "portfolio";
  let mediaKind: "image" | "video" | "audio" = "image";

  if (IMAGE_TYPES.has(file.type)) {
    folder = "portfolio";
    mediaKind = "image";
    if (file.size > MAX_IMAGE_BYTES) {
      return NextResponse.json({ error: "Image file must be 10 MB or smaller." }, { status: 400 });
    }
  } else if (VIDEO_TYPES.has(file.type)) {
    folder = "videos";
    mediaKind = "video";
    if (file.size > MAX_VIDEO_BYTES) {
      return NextResponse.json({ error: "Video file must be 45 MB or smaller." }, { status: 400 });
    }
  } else if (AUDIO_TYPES.has(file.type)) {
    folder = "audio";
    mediaKind = "audio";
    if (file.size > MAX_AUDIO_BYTES) {
      return NextResponse.json({ error: "Audio file must be 20 MB or smaller." }, { status: 400 });
    }
  } else {
    return NextResponse.json(
      {
        error:
          "Unsupported file type. Upload JPG/PNG/WebP images, MP4/WebM videos, or MP3/WAV/OGG/M4A audio.",
      },
      { status: 400 }
    );
  }

  const ext = file.name.split(".").pop()?.toLowerCase().replace(/[^a-z0-9]/g, "") || "bin";
  const baseName = file.name
    .replace(/\.[^.]+$/, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40);
  const objectPath = `${folder}/${Date.now()}-${baseName || "media"}.${ext}`;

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
    action: `studio.${mediaKind}_upload`,
    entityType: "storage.objects",
    metadata: { path: objectPath, mediaKind },
  });

  return NextResponse.json(
    { url: pubData.publicUrl, publicUrl: pubData.publicUrl, mediaKind },
    { status: 201 }
  );
}
