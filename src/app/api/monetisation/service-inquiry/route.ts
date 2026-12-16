import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { z } from "zod";
import { getPublicEnv, isSupabaseConfigured } from "@/lib/env";
import { getServerEnv } from "@/lib/env.server";

const cvReviewInquirySchema = z.object({
  fullName: z.string().trim().min(2, "Full name is required.").max(120),
  email: z.string().trim().email("Enter a valid email address."),
  serviceType: z.enum(["cv_review", "sop_review", "premium_template_pack"]),
  targetRoleOrProgramme: z
    .string()
    .trim()
    .min(4, "Describe the museum role, fellowship, or programme you are applying to.")
    .max(200),
  notes: z.string().trim().max(1500).optional().default(""),
  honeypot: z.string().optional().default(""),
});

export async function POST(request: Request) {
  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return NextResponse.json({ ok: false, message: "Invalid JSON." }, { status: 400 });
  }

  const parsed = cvReviewInquirySchema.safeParse(raw);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, message: parsed.error.issues[0]?.message ?? "Invalid inquiry details." },
      { status: 400 }
    );
  }

  if (parsed.data.honeypot.trim().length > 0) {
    return NextResponse.json({ ok: true, message: "Inquiry received." });
  }

  const refCode = `REV-${crypto.randomUUID().slice(0, 8).toUpperCase()}`;
  const publicEnv = getPublicEnv();
  const serverEnv = getServerEnv();

  if (
    isSupabaseConfigured() &&
    publicEnv.NEXT_PUBLIC_SUPABASE_URL &&
    serverEnv.SUPABASE_SERVICE_ROLE_KEY
  ) {
    const supabaseAdmin = createClient(
      publicEnv.NEXT_PUBLIC_SUPABASE_URL,
      serverEnv.SUPABASE_SERVICE_ROLE_KEY,
      { auth: { persistSession: false, autoRefreshToken: false } }
    );

    const stream =
      parsed.data.serviceType === "premium_template_pack"
        ? "premium_cv_template"
        : "paid_cv_review";

    await supabaseAdmin.from("revenue_ledger").insert({
      stream,
      description: `${refCode} | ${parsed.data.serviceType} | ${parsed.data.fullName} (${parsed.data.email}) — ${parsed.data.targetRoleOrProgramme}`,
      amount_cents: 0,
      currency: "USD",
      status: "pending",
    });

    return NextResponse.json(
      {
        ok: true,
        persisted: true,
        referenceCode: refCode,
        message: "Review inquiry logged. We will respond with scope and scheduling details.",
      },
      { status: 201 }
    );
  }

  return NextResponse.json(
    {
      ok: true,
      persisted: false,
      referenceCode: refCode,
      message:
        "Inquiry validated. Live ledger recording activates once Supabase credentials are connected.",
    },
    { status: 202 }
  );
}
