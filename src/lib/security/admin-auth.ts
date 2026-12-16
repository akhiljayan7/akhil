import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";
import { isSupabaseConfigured } from "@/lib/env";
import { canAccessAdminDashboard, canAccessAdminModule } from "@/lib/security/rbac";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { AdminModuleSlug } from "@/types/admin";
import type { AppRole, ProfileRow } from "@/types/database";

export interface AdminSessionContext {
  status: "unconfigured" | "unauthenticated" | "forbidden" | "mfa_required" | "authorized";
  userId?: string;
  email?: string;
  profile?: ProfileRow;
  role?: AppRole;
  aal?: string | null;
  hasTotpMfa?: boolean;
}

export async function getAdminSessionContext(): Promise<AdminSessionContext> {
  if (!isSupabaseConfigured()) {
    return { status: "unconfigured" };
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return { status: "unconfigured" };
  }

  // Always verify user server-side via getUser() rather than trusting cookie session
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    return { status: "unauthenticated" };
  }

  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .maybeSingle();

  if (profileError || !profile) {
    return { status: "forbidden", userId: user.id, email: user.email };
  }

  const typedProfile = profile as ProfileRow;
  if (!typedProfile.is_active || !canAccessAdminDashboard(typedProfile.role)) {
    return {
      status: "forbidden",
      userId: user.id,
      email: user.email,
      profile: typedProfile,
      role: typedProfile.role,
    };
  }

  const { data: aalData } = await supabase.auth.mfa.getAuthenticatorAssuranceLevel();
  const hasTotpMfa = Boolean(aalData?.nextLevel === "aal2");

  if (aalData?.nextLevel === "aal2" && aalData.currentLevel !== "aal2") {
    return {
      status: "mfa_required",
      userId: user.id,
      email: user.email,
      profile: typedProfile,
      role: typedProfile.role,
      aal: aalData.currentLevel,
      hasTotpMfa: true,
    };
  }

  return {
    status: "authorized",
    userId: user.id,
    email: user.email,
    profile: typedProfile,
    role: typedProfile.role,
    aal: aalData?.currentLevel ?? "aal1",
    hasTotpMfa,
  };
}

export async function requireAdminApiContext(moduleSlug: AdminModuleSlug): Promise<
  | { ok: true; supabase: SupabaseClient; ctx: Required<Pick<AdminSessionContext, "userId" | "email" | "profile" | "role">> & AdminSessionContext }
  | { ok: false; status: number; message: string }
> {
  const ctx = await getAdminSessionContext();

  if (ctx.status === "unconfigured") {
    return { ok: false, status: 503, message: "Supabase authentication is not configured." };
  }
  if (ctx.status === "unauthenticated") {
    return { ok: false, status: 401, message: "Authentication required." };
  }
  if (ctx.status === "mfa_required") {
    return {
      ok: false,
      status: 403,
      message: "Two-factor authentication verification required.",
    };
  }
  if (ctx.status !== "authorized" || !ctx.profile || !ctx.role || !ctx.userId) {
    return { ok: false, status: 403, message: "Administrator privileges required." };
  }
  if (!canAccessAdminModule(ctx.role, moduleSlug)) {
    return {
      ok: false,
      status: 403,
      message: `Insufficient role permissions for module: ${moduleSlug}.`,
    };
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return { ok: false, status: 503, message: "Supabase client unavailable." };
  }

  return {
    ok: true,
    supabase,
    ctx: {
      ...ctx,
      userId: ctx.userId,
      email: ctx.email ?? ctx.profile.email,
      profile: ctx.profile,
      role: ctx.role,
    },
  };
}

export async function logAdminActivity(
  supabase: SupabaseClient,
  actor: { userId: string; email: string },
  entry: {
    action: string;
    entityType: string;
    entityId?: string | null;
    metadata?: Record<string, unknown>;
  }
) {
  await supabase.from("admin_activity_logs").insert({
    actor_id: actor.userId,
    actor_email: actor.email,
    action: entry.action,
    entity_type: entry.entityType,
    entity_id: entry.entityId ?? null,
    metadata: entry.metadata ?? {},
  });
}
