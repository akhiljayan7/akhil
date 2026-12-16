import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { employerSubmissionSchema } from "@/lib/careers/validation";
import { getPublicEnv } from "@/lib/env";
import { getServerEnv } from "@/lib/env.server";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const parsed = employerSubmissionSchema.safeParse(body);
  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      if (!errors[key]) errors[key] = issue.message;
    }
    return NextResponse.json(
      {
        ok: false,
        message: "Validation failed. Please correct the highlighted fields.",
        errors,
      },
      { status: 400 }
    );
  }

  const data = parsed.data;

  // Honeypot triggered: pretend success without storing spam
  if (data.websiteHoneypot.trim().length > 0) {
    return NextResponse.json({
      ok: true,
      persisted: false,
      message: "Submission received.",
    });
  }

  const referenceCode = `SUB-${crypto.randomUUID().slice(0, 8).toUpperCase()}`;
  const publicEnv = getPublicEnv();
  const serverEnv = getServerEnv();

  if (publicEnv.NEXT_PUBLIC_SUPABASE_URL && serverEnv.SUPABASE_SERVICE_ROLE_KEY) {
    try {
      const supabaseAdmin = createClient(
        publicEnv.NEXT_PUBLIC_SUPABASE_URL,
        serverEnv.SUPABASE_SERVICE_ROLE_KEY,
        { auth: { persistSession: false, autoRefreshToken: false } }
      );

      const { data: catRow } = await supabaseAdmin
        .from("career_categories")
        .select("id")
        .eq("slug", data.categorySlug)
        .maybeSingle();

      const { error: insertError } = await supabaseAdmin
        .from("employer_submissions")
        .insert({
          organisation_name: data.organisationName,
          contact_name: data.contactName,
          contact_email: data.contactEmail,
          organisation_website: data.organisationWebsite || null,
          title: data.title,
          category_id: catRow?.id ?? null,
          opportunity_type: data.opportunityType,
          workplace_type: data.workplaceType,
          country: data.country,
          city: data.city || null,
          salary_text: data.salaryText || null,
          deadline_at: data.isRollingDeadline ? null : data.deadlineAt || null,
          is_rolling_deadline: data.isRollingDeadline,
          official_apply_url: data.officialApplyUrl,
          description: data.description,
          wants_sponsored_upgrade: data.wantsSponsoredUpgrade,
          confirmation_authentic: data.confirmationAuthentic,
          status: "pending",
        });

      if (insertError) {
        return NextResponse.json(
          {
            ok: false,
            message: "Unable to record submission in database right now.",
          },
          { status: 500 }
        );
      }

      return NextResponse.json(
        {
          ok: true,
          persisted: true,
          referenceCode,
          message:
            "Thank you. Your opportunity has been queued for administrator moderation review.",
        },
        { status: 201 }
      );
    } catch {
      return NextResponse.json(
        { ok: false, message: "Server error processing submission." },
        { status: 500 }
      );
    }
  }

  // Honest pre-Stage 6 response when Supabase env keys are not yet connected
  return NextResponse.json(
    {
      ok: true,
      persisted: false,
      referenceCode,
      message:
        "Listing passed server-side validation. Live database persistence activates once Supabase environment credentials are connected in Stage 6.",
    },
    { status: 202 }
  );
}
