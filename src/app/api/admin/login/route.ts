import { NextResponse } from "next/server";
import { z } from "zod";
import { isSupabaseConfigured } from "@/lib/env";
import { canAccessAdminDashboard } from "@/lib/security/admin-auth";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { ProfileRow } from "@/types/database";

const adminLoginSchema = z.object({
  email: z.string().trim().email("Enter your administrator email address."),
  password: z.string().min(1, "Password is required."),
});

export async function POST(request: Request) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      { ok: false, message: "Supabase authentication is not configured." },
      { status: 503 }
    );
  }

  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return NextResponse.json({ ok: false, message: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = adminLoginSchema.safeParse(raw);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, message: parsed.error.issues[0]?.message ?? "Invalid credentials format." },
      { status: 400 }
    );
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return NextResponse.json({ ok: false, message: "Auth client unavailable." }, { status: 503 });
  }

  const { data: signInData, error: signInError } = await supabase.auth.signInWithPassword({
    email: parsed.data.email,
    password: parsed.data.password,
  });

  if (signInError || !signInData.user) {
    return NextResponse.json(
      { ok: false, message: "Invalid administrator email or password." },
      { status: 401 }
    );
  }

  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", signInData.user.id)
    .maybeSingle();

  const typedProfile = profile as ProfileRow | null;
  if (
    profileError ||
    !typedProfile ||
    !typedProfile.is_active ||
    !canAccessAdminDashboard(typedProfile.role)
  ) {
    await supabase.auth.signOut();
    return NextResponse.json(
      { ok: false, message: "Access denied: administrator permissions are required." },
      { status: 403 }
    );
  }

  const { data: aalData } = await supabase.auth.mfa.getAuthenticatorAssuranceLevel();
  const mfaRequired = Boolean(aalData?.nextLevel === "aal2" && aalData.currentLevel !== "aal2");

  return NextResponse.json({
    ok: true,
    mfaRequired,
    role: typedProfile.role,
  });
}
