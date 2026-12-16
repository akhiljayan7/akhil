import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { type JobAlertCriterion, matchVacanciesForAlert } from "@/lib/careers/alert-matcher";
import { getPublicEnv } from "@/lib/env";
import { getServerEnv } from "@/lib/env.server";
import type { VacancyWithRelations } from "@/types/careers";

export async function POST(request: Request) {
  const serverEnv = getServerEnv();
  const publicEnv = getPublicEnv();

  if (!serverEnv.CRON_SECRET) {
    return NextResponse.json(
      { error: "Cron secret is not configured." },
      { status: 503 }
    );
  }

  const authHeader = request.headers.get("authorization");
  if (authHeader !== `Bearer ${serverEnv.CRON_SECRET}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!publicEnv.NEXT_PUBLIC_SUPABASE_URL || !serverEnv.SUPABASE_SERVICE_ROLE_KEY) {
    return NextResponse.json(
      { error: "Supabase service role not configured." },
      { status: 503 }
    );
  }

  const supabaseAdmin = createClient(
    publicEnv.NEXT_PUBLIC_SUPABASE_URL,
    serverEnv.SUPABASE_SERVICE_ROLE_KEY,
    { auth: { persistSession: false, autoRefreshToken: false } }
  );

  const [{ data: alertsData }, { data: vacanciesData }] = await Promise.all([
    supabaseAdmin
      .from("job_alerts")
      .select("*, profiles!inner(email, is_active)")
      .eq("is_active", true),
    supabaseAdmin
      .from("vacancies")
      .select(
        `
        *,
        career_categories ( slug, name ),
        institutions ( name, is_verified )
      `
      )
      .eq("status", "published")
      .order("published_at", { ascending: false })
      .limit(200),
  ]);

  const vacancies: VacancyWithRelations[] = (vacanciesData ?? []).map((v) => {
    const cat = v.career_categories as { slug?: string; name?: string } | null;
    const inst = v.institutions as { name?: string; is_verified?: boolean } | null;
    return {
      ...(v as VacancyWithRelations),
      category_slug: cat?.slug,
      category_name: cat?.name,
      institution_name: inst?.name ?? v.institution_name_override ?? undefined,
      institution_verified: inst?.is_verified ?? false,
    };
  });

  let emailsSent = 0;
  const nowIso = new Date().toISOString();

  for (const rawAlert of alertsData ?? []) {
    const profile = rawAlert.profiles as { email?: string; is_active?: boolean } | null;
    if (!profile?.email || !profile.is_active) continue;

    const alert = rawAlert as unknown as JobAlertCriterion;
    const matches = matchVacanciesForAlert(alert, vacancies);
    if (matches.length === 0) continue;

    if (serverEnv.RESEND_API_KEY) {
      const lines = matches
        .slice(0, 10)
        .map(
          (m) =>
            `• ${m.title} (${m.country}) — ${publicEnv.NEXT_PUBLIC_SITE_URL}/careers/jobs/${m.slug}`
        )
        .join("\n");

      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${serverEnv.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: serverEnv.ALERT_FROM_EMAIL || "Akhil T J Careers <alerts@akhiltj.in>",
          to: [profile.email],
          subject: `${matches.length} New Heritage Opportunity Match${matches.length === 1 ? "" : "es"} — ${alert.name}`,
          text: `Matching verified opportunities on akhiltj.in:\n\n${lines}\n\nManage alerts at ${publicEnv.NEXT_PUBLIC_SITE_URL}/careers/account`,
        }),
      });

      if (resendRes.ok) {
        emailsSent++;
        await supabaseAdmin
          .from("job_alerts")
          .update({ last_sent_at: nowIso })
          .eq("id", alert.id);
      }
    }
  }

  return NextResponse.json({
    ok: true,
    alertsChecked: alertsData?.length ?? 0,
    emailsSent,
    emailProviderConfigured: Boolean(serverEnv.RESEND_API_KEY),
  });
}
