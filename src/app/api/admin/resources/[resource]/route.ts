import { NextResponse } from "next/server";
import { z } from "zod";
import {
  advertisementAdminSchema,
  affiliateLinkAdminSchema,
  categoryAdminSchema,
  institutionAdminSchema,
  revenueEntryAdminSchema,
  sitePageAdminSchema,
  siteSettingsAdminSchema,
  sponsoredListingAdminSchema,
  submissionDecisionSchema,
  templateAdminSchema,
  userRoleChangeSchema,
  vacancyAdminSchema,
} from "@/lib/admin/validation";
import { logAdminActivity, requireAdminApiContext } from "@/lib/security/admin-auth";
import { canChangeUserRole } from "@/lib/security/rbac";
import {
  getPortfolioMedia,
  portfolioMediaItemSchema,
  type PortfolioMediaItem,
} from "@/lib/portfolio/media-repository";
import { getSiteStudioConfig, siteStudioSchema } from "@/lib/studio/site-studio";
import type { AdminModuleSlug } from "@/types/admin";

const VALID_RESOURCES = new Set<AdminModuleSlug>([
  "overview",
  "vacancies",
  "submissions",
  "institutions",
  "users",
  "categories",
  "templates",
  "ads",
  "affiliates",
  "sponsored",
  "pages",
  "analytics",
  "logs",
  "settings",
]);

function slugifyTitle(title: string): string {
  const base = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 64);
  return `${base || "opportunity"}-${crypto.randomUUID().slice(0, 6)}`;
}

const deleteBodySchema = z.object({
  id: z.string().uuid(),
});

export async function GET(
  _request: Request,
  context: { params: Promise<{ resource: string }> }
) {
  const { resource } = await context.params;
  if (!VALID_RESOURCES.has(resource as AdminModuleSlug)) {
    return NextResponse.json({ error: "Unknown admin resource." }, { status: 404 });
  }

  const moduleSlug = resource as AdminModuleSlug;
  const auth = await requireAdminApiContext(moduleSlug);
  if (!auth.ok) {
    return NextResponse.json({ error: auth.message }, { status: auth.status });
  }

  const { supabase } = auth;

  switch (moduleSlug) {
    case "overview": {
      const [vacancies, pendingSubs, institutions, users, logs] = await Promise.all([
        supabase.from("vacancies").select("id, status", { count: "exact" }),
        supabase
          .from("employer_submissions")
          .select("id", { count: "exact" })
          .eq("status", "pending"),
        supabase.from("institutions").select("id", { count: "exact" }),
        supabase.from("profiles").select("id", { count: "exact" }),
        supabase
          .from("admin_activity_logs")
          .select("*")
          .order("created_at", { ascending: false })
          .limit(10),
      ]);
      return NextResponse.json({
        counts: {
          vacanciesTotal: vacancies.count ?? 0,
          publishedVacancies:
            vacancies.data?.filter((v) => v.status === "published").length ?? 0,
          pendingSubmissions: pendingSubs.count ?? 0,
          institutions: institutions.count ?? 0,
          users: users.count ?? 0,
        },
        recentLogs: logs.data ?? [],
      });
    }
    case "vacancies": {
      const { data, error } = await supabase
        .from("vacancies")
        .select("*")
        .order("updated_at", { ascending: false })
        .limit(200);
      if (error) return NextResponse.json({ error: error.message }, { status: 500 });
      return NextResponse.json({ items: data ?? [] });
    }
    case "submissions": {
      const { data, error } = await supabase
        .from("employer_submissions")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(200);
      if (error) return NextResponse.json({ error: error.message }, { status: 500 });
      return NextResponse.json({ items: data ?? [] });
    }
    case "institutions": {
      const { data, error } = await supabase
        .from("institutions")
        .select("*")
        .order("name", { ascending: true })
        .limit(200);
      if (error) return NextResponse.json({ error: error.message }, { status: 500 });
      return NextResponse.json({ items: data ?? [] });
    }
    case "users": {
      const { data, error } = await supabase
        .from("profiles")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(200);
      if (error) return NextResponse.json({ error: error.message }, { status: 500 });
      return NextResponse.json({ items: data ?? [] });
    }
    case "categories": {
      const { data, error } = await supabase
        .from("career_categories")
        .select("*")
        .order("sort_order", { ascending: true });
      if (error) return NextResponse.json({ error: error.message }, { status: 500 });
      return NextResponse.json({ items: data ?? [] });
    }
    case "templates": {
      const { data, error } = await supabase
        .from("cv_templates")
        .select("*")
        .order("sort_order", { ascending: true });
      if (error) return NextResponse.json({ error: error.message }, { status: 500 });
      return NextResponse.json({ items: data ?? [] });
    }
    case "ads": {
      const { data, error } = await supabase
        .from("advertisements")
        .select("*")
        .order("updated_at", { ascending: false });
      if (error) return NextResponse.json({ error: error.message }, { status: 500 });
      return NextResponse.json({ items: data ?? [] });
    }
    case "affiliates": {
      const { data, error } = await supabase
        .from("affiliate_links")
        .select("*")
        .order("updated_at", { ascending: false });
      if (error) return NextResponse.json({ error: error.message }, { status: 500 });
      return NextResponse.json({ items: data ?? [] });
    }
    case "sponsored": {
      const { data, error } = await supabase
        .from("sponsored_listings")
        .select("*")
        .order("created_at", { ascending: false });
      if (error) return NextResponse.json({ error: error.message }, { status: 500 });
      return NextResponse.json({ items: data ?? [] });
    }
    case "pages": {
      const [{ data, error }, portfolioMedia, studioConfig] = await Promise.all([
        supabase.from("site_pages").select("*").order("slug", { ascending: true }),
        getPortfolioMedia(),
        getSiteStudioConfig(),
      ]);
      if (error) return NextResponse.json({ error: error.message }, { status: 500 });
      return NextResponse.json({ items: data ?? [], portfolioMedia, studioConfig });
    }
    case "analytics": {
      const [eventsRes, revenueRes] = await Promise.all([
        supabase
          .from("analytics_events")
          .select("event_type")
          .order("created_at", { ascending: false })
          .limit(1000),
        supabase
          .from("revenue_ledger")
          .select("*")
          .order("recorded_at", { ascending: false })
          .limit(200),
      ]);
      return NextResponse.json({
        events: eventsRes.data ?? [],
        revenue: revenueRes.data ?? [],
      });
    }
    case "logs": {
      const { data, error } = await supabase
        .from("admin_activity_logs")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(200);
      if (error) return NextResponse.json({ error: error.message }, { status: 500 });
      return NextResponse.json({ items: data ?? [] });
    }
    case "settings": {
      const { data, error } = await supabase.from("site_settings").select("*");
      if (error) return NextResponse.json({ error: error.message }, { status: 500 });
      return NextResponse.json({ items: data ?? [] });
    }
  }
}

export async function POST(
  request: Request,
  context: { params: Promise<{ resource: string }> }
) {
  const { resource } = await context.params;
  if (!VALID_RESOURCES.has(resource as AdminModuleSlug)) {
    return NextResponse.json({ error: "Unknown admin resource." }, { status: 404 });
  }

  const moduleSlug = resource as AdminModuleSlug;
  if (moduleSlug === "logs" || moduleSlug === "overview") {
    return NextResponse.json({ error: "Method not allowed on read-only resource." }, { status: 405 });
  }

  const auth = await requireAdminApiContext(moduleSlug);
  if (!auth.ok) {
    return NextResponse.json({ error: auth.message }, { status: auth.status });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const { supabase, ctx } = auth;

  switch (moduleSlug) {
    case "vacancies": {
      const parsed = vacancyAdminSchema.safeParse(body);
      if (!parsed.success) {
        return NextResponse.json(
          { error: parsed.error.issues[0]?.message ?? "Invalid vacancy fields." },
          { status: 400 }
        );
      }
      const { id, ...fields } = parsed.data;
      const basePayload = {
        ...fields,
        published_at: fields.status === "published" ? new Date().toISOString() : null,
        updated_by: ctx.userId,
      };
      const { data, error } = id
        ? await supabase
            .from("vacancies")
            .update(basePayload)
            .eq("id", id)
            .select("*")
            .single()
        : await supabase
            .from("vacancies")
            .insert({ ...basePayload, created_by: ctx.userId })
            .select("*")
            .single();

      if (error) return NextResponse.json({ error: error.message }, { status: 400 });
      await logAdminActivity(supabase, ctx, {
        action: id ? "vacancy.update" : "vacancy.create",
        entityType: "vacancies",
        entityId: data.id,
        metadata: { slug: data.slug, status: data.status },
      });
      return NextResponse.json({ item: data }, { status: id ? 200 : 201 });
    }

    case "submissions": {
      const parsed = submissionDecisionSchema.safeParse(body);
      if (!parsed.success) {
        return NextResponse.json(
          { error: parsed.error.issues[0]?.message ?? "Invalid submission decision." },
          { status: 400 }
        );
      }

      const { data: sub, error: fetchErr } = await supabase
        .from("employer_submissions")
        .select("*")
        .eq("id", parsed.data.id)
        .maybeSingle();

      if (fetchErr || !sub) {
        return NextResponse.json({ error: "Submission not found." }, { status: 404 });
      }

      let publishedVacancyId: string | null = sub.published_vacancy_id;

      if (parsed.data.decision === "approve" && parsed.data.publish_immediately && !publishedVacancyId) {
        if (!sub.category_id) {
          return NextResponse.json(
            { error: "Submission requires a valid category before publishing." },
            { status: 400 }
          );
        }
        const vacancySlug = parsed.data.slug || slugifyTitle(sub.title);
        const { data: createdVacancy, error: vacErr } = await supabase
          .from("vacancies")
          .insert({
            slug: vacancySlug,
            title: sub.title,
            institution_name_override: sub.organisation_name,
            category_id: sub.category_id,
            opportunity_type: sub.opportunity_type,
            workplace_type: sub.workplace_type,
            country: sub.country,
            city: sub.city,
            salary_text: sub.salary_text,
            deadline_at: sub.deadline_at,
            is_rolling_deadline: sub.is_rolling_deadline,
            official_apply_url: sub.official_apply_url,
            source_attribution: `Employer portal submission (${sub.organisation_name})`,
            summary: String(sub.description).slice(0, 280),
            description: sub.description,
            is_sponsored: false,
            sponsor_label: null,
            status: "published",
            published_at: new Date().toISOString(),
            created_by: ctx.userId,
            updated_by: ctx.userId,
          })
          .select("id")
          .single();

        if (vacErr) {
          return NextResponse.json({ error: vacErr.message }, { status: 400 });
        }
        publishedVacancyId = createdVacancy.id;
      }

      const nextStatus =
        parsed.data.decision === "approve"
          ? "approved"
          : parsed.data.decision === "reject"
            ? "rejected"
            : "under_review";

      const { data: updated, error: updErr } = await supabase
        .from("employer_submissions")
        .update({
          status: nextStatus,
          reviewer_id: ctx.userId,
          reviewer_notes: parsed.data.reviewer_notes ?? null,
          published_vacancy_id: publishedVacancyId,
          reviewed_at: new Date().toISOString(),
        })
        .eq("id", sub.id)
        .select("*")
        .single();

      if (updErr) return NextResponse.json({ error: updErr.message }, { status: 400 });
      await logAdminActivity(supabase, ctx, {
        action: `submission.${parsed.data.decision}`,
        entityType: "employer_submissions",
        entityId: sub.id,
        metadata: { nextStatus, publishedVacancyId },
      });
      return NextResponse.json({ item: updated });
    }

    case "users": {
      const parsed = userRoleChangeSchema.safeParse(body);
      if (!parsed.success) {
        return NextResponse.json(
          { error: parsed.error.issues[0]?.message ?? "Invalid user update." },
          { status: 400 }
        );
      }

      if (!canChangeUserRole(ctx.userId, parsed.data.id, ctx.role)) {
        return NextResponse.json(
          {
            error:
              "Security policy forbids modifying your own role, and only an active Super Admin may change another user's role.",
          },
          { status: 403 }
        );
      }

      const { data, error } = await supabase
        .from("profiles")
        .update({ role: parsed.data.role, is_active: parsed.data.is_active })
        .eq("id", parsed.data.id)
        .select("*")
        .single();

      if (error) return NextResponse.json({ error: error.message }, { status: 403 });
      await logAdminActivity(supabase, ctx, {
        action: "user.role_change",
        entityType: "profiles",
        entityId: parsed.data.id,
        metadata: { role: parsed.data.role, is_active: parsed.data.is_active },
      });
      return NextResponse.json({ item: data });
    }

    case "institutions": {
      const parsed = institutionAdminSchema.safeParse(body);
      if (!parsed.success) {
        return NextResponse.json({ error: parsed.error.issues[0]?.message }, { status: 400 });
      }
      const row = {
        ...parsed.data,
        website_url: parsed.data.website_url || null,
        created_by: parsed.data.id ? undefined : ctx.userId,
      };
      const { data, error } = parsed.data.id
        ? await supabase.from("institutions").update(row).eq("id", parsed.data.id).select("*").single()
        : await supabase.from("institutions").insert(row).select("*").single();
      if (error) return NextResponse.json({ error: error.message }, { status: 400 });
      await logAdminActivity(supabase, ctx, {
        action: parsed.data.id ? "institution.update" : "institution.create",
        entityType: "institutions",
        entityId: data.id,
      });
      return NextResponse.json({ item: data }, { status: parsed.data.id ? 200 : 201 });
    }

    case "categories": {
      const parsed = categoryAdminSchema.safeParse(body);
      if (!parsed.success) {
        return NextResponse.json({ error: parsed.error.issues[0]?.message }, { status: 400 });
      }
      const { data, error } = parsed.data.id
        ? await supabase
            .from("career_categories")
            .update(parsed.data)
            .eq("id", parsed.data.id)
            .select("*")
            .single()
        : await supabase.from("career_categories").insert(parsed.data).select("*").single();
      if (error) return NextResponse.json({ error: error.message }, { status: 400 });
      await logAdminActivity(supabase, ctx, {
        action: parsed.data.id ? "category.update" : "category.create",
        entityType: "career_categories",
        entityId: data.id,
      });
      return NextResponse.json({ item: data });
    }

    case "templates": {
      const parsed = templateAdminSchema.safeParse(body);
      if (!parsed.success) {
        return NextResponse.json({ error: parsed.error.issues[0]?.message }, { status: 400 });
      }
      const { data, error } = parsed.data.id
        ? await supabase
            .from("cv_templates")
            .update(parsed.data)
            .eq("id", parsed.data.id)
            .select("*")
            .single()
        : await supabase.from("cv_templates").insert(parsed.data).select("*").single();
      if (error) return NextResponse.json({ error: error.message }, { status: 400 });
      await logAdminActivity(supabase, ctx, {
        action: parsed.data.id ? "template.update" : "template.create",
        entityType: "cv_templates",
        entityId: data.id,
      });
      return NextResponse.json({ item: data });
    }

    case "ads": {
      const parsed = advertisementAdminSchema.safeParse(body);
      if (!parsed.success) {
        return NextResponse.json({ error: parsed.error.issues[0]?.message }, { status: 400 });
      }
      const row = {
        ...parsed.data,
        image_url: parsed.data.image_url || null,
        video_url: parsed.data.video_url || null,
        target_url: parsed.data.target_url || null,
        created_by: parsed.data.id ? undefined : ctx.userId,
      };
      const { data, error } = parsed.data.id
        ? await supabase.from("advertisements").update(row).eq("id", parsed.data.id).select("*").single()
        : await supabase.from("advertisements").insert(row).select("*").single();
      if (error) return NextResponse.json({ error: error.message }, { status: 400 });
      await logAdminActivity(supabase, ctx, {
        action: parsed.data.id ? "ad.update" : "ad.create",
        entityType: "advertisements",
        entityId: data.id,
      });
      return NextResponse.json({ item: data });
    }

    case "affiliates": {
      const parsed = affiliateLinkAdminSchema.safeParse(body);
      if (!parsed.success) {
        return NextResponse.json({ error: parsed.error.issues[0]?.message }, { status: 400 });
      }
      const row = {
        ...parsed.data,
        created_by: parsed.data.id ? undefined : ctx.userId,
      };
      const { data, error } = parsed.data.id
        ? await supabase
            .from("affiliate_links")
            .update(row)
            .eq("id", parsed.data.id)
            .select("*")
            .single()
        : await supabase.from("affiliate_links").insert(row).select("*").single();
      if (error) return NextResponse.json({ error: error.message }, { status: 400 });
      await logAdminActivity(supabase, ctx, {
        action: parsed.data.id ? "affiliate.update" : "affiliate.create",
        entityType: "affiliate_links",
        entityId: data.id,
      });
      return NextResponse.json({ item: data });
    }

    case "sponsored": {
      const parsed = sponsoredListingAdminSchema.safeParse(body);
      if (!parsed.success) {
        return NextResponse.json({ error: parsed.error.issues[0]?.message }, { status: 400 });
      }
      const row = {
        ...parsed.data,
        created_by: parsed.data.id ? undefined : ctx.userId,
      };
      const { data, error } = parsed.data.id
        ? await supabase
            .from("sponsored_listings")
            .update(row)
            .eq("id", parsed.data.id)
            .select("*")
            .single()
        : await supabase.from("sponsored_listings").insert(row).select("*").single();
      if (error) return NextResponse.json({ error: error.message }, { status: 400 });
      await logAdminActivity(supabase, ctx, {
        action: parsed.data.id ? "sponsored.update" : "sponsored.create",
        entityType: "sponsored_listings",
        entityId: data.id,
      });
      return NextResponse.json({ item: data });
    }

    case "pages": {
      const action = typeof body === "object" && body !== null ? (body as { action?: string }).action : undefined;

      if (action === "save_studio") {
        const parsedStudio = siteStudioSchema.safeParse(body);
        if (!parsedStudio.success) {
          return NextResponse.json(
            { error: parsedStudio.error.issues[0]?.message ?? "Invalid site studio settings." },
            { status: 400 }
          );
        }
        const { error: studioErr } = await supabase
          .from("site_settings")
          .upsert(
            {
              key: "site_studio",
              is_public: true,
              description: "Website theme, layout visibility, and featured video/audio CMS settings",
              value_json: parsedStudio.data,
              updated_by: ctx.userId,
            },
            { onConflict: "key" }
          );
        if (studioErr) {
          return NextResponse.json({ error: studioErr.message }, { status: 400 });
        }
        await logAdminActivity(supabase, ctx, {
          action: "site_studio.update",
          entityType: "site_settings",
          metadata: { theme: parsedStudio.data.theme },
        });
        return NextResponse.json({ studioConfig: parsedStudio.data });
      }

      if (action === "add_photo" || action === "delete_photo") {
        const currentItems = await getPortfolioMedia();
        let nextItems: PortfolioMediaItem[] = currentItems;

        if (action === "add_photo") {
          const parsedPhoto = portfolioMediaItemSchema.safeParse(body);
          if (!parsedPhoto.success) {
            return NextResponse.json(
              { error: parsedPhoto.error.issues[0]?.message ?? "Invalid photo details." },
              { status: 400 }
            );
          }
          const created: PortfolioMediaItem = {
            id: crypto.randomUUID(),
            section: parsedPhoto.data.section,
            title: parsedPhoto.data.title,
            location: parsedPhoto.data.location || "",
            caption: parsedPhoto.data.caption || "",
            imageUrl: parsedPhoto.data.imageUrl,
            createdAt: new Date().toISOString(),
          };
          nextItems = [created, ...currentItems];
        } else {
          const photoId = (body as { id?: string }).id;
          if (!photoId) {
            return NextResponse.json({ error: "Photo id required." }, { status: 400 });
          }
          nextItems = currentItems.filter((item) => item.id !== photoId);
        }

        const { error: settingsErr } = await supabase
          .from("site_settings")
          .upsert(
            {
              key: "portfolio_media",
              is_public: true,
              description: "Portfolio gallery photos uploaded through admin",
              value_json: { items: nextItems },
              updated_by: ctx.userId,
            },
            { onConflict: "key" }
          );
        if (settingsErr) {
          return NextResponse.json({ error: settingsErr.message }, { status: 400 });
        }
        await logAdminActivity(supabase, ctx, {
          action: action === "add_photo" ? "portfolio_media.add" : "portfolio_media.delete",
          entityType: "site_settings",
        });
        return NextResponse.json({ portfolioMedia: nextItems });
      }

      const parsed = sitePageAdminSchema.safeParse(body);
      if (!parsed.success) {
        return NextResponse.json({ error: parsed.error.issues[0]?.message }, { status: 400 });
      }
      const row = {
        ...parsed.data,
        updated_by: ctx.userId,
      };
      const { data, error } = await supabase
        .from("site_pages")
        .upsert(row, { onConflict: "slug" })
        .select("*")
        .single();
      if (error) return NextResponse.json({ error: error.message }, { status: 400 });
      await logAdminActivity(supabase, ctx, {
        action: "site_page.upsert",
        entityType: "site_pages",
        entityId: data.id,
        metadata: { slug: data.slug },
      });
      return NextResponse.json({ item: data });
    }

    case "analytics": {
      const parsed = revenueEntryAdminSchema.safeParse(body);
      if (!parsed.success) {
        return NextResponse.json({ error: parsed.error.issues[0]?.message }, { status: 400 });
      }
      const { data, error } = await supabase
        .from("revenue_ledger")
        .insert({ ...parsed.data, created_by: ctx.userId })
        .select("*")
        .single();
      if (error) return NextResponse.json({ error: error.message }, { status: 400 });
      await logAdminActivity(supabase, ctx, {
        action: "revenue.record",
        entityType: "revenue_ledger",
        entityId: data.id,
        metadata: { stream: data.stream, amount_cents: data.amount_cents },
      });
      return NextResponse.json({ item: data }, { status: 201 });
    }

    case "settings": {
      const parsed = siteSettingsAdminSchema.safeParse(body);
      if (!parsed.success) {
        return NextResponse.json({ error: parsed.error.issues[0]?.message }, { status: 400 });
      }
      const tasks = [
        supabase
          .from("site_settings")
          .upsert(
            {
              key: "monetisation_controls",
              is_public: true,
              value_json: {
                adsenseEnabled: parsed.data.adsenseEnabled,
                affiliatesEnabled: parsed.data.affiliatesEnabled,
                sponsoredListingsEnabled: parsed.data.sponsoredListingsEnabled,
                paidCvReviewEnabled: parsed.data.paidCvReviewEnabled,
              },
              updated_by: ctx.userId,
            },
            { onConflict: "key" }
          ),
        supabase
          .from("site_settings")
          .upsert(
            {
              key: "admin_security_policy",
              is_public: false,
              value_json: {
                requireMfaForSuperAdmin: parsed.data.requireMfaForSuperAdmin,
                allowPublicAdminSignup: false,
                sessionMaxHours: 12,
              },
              updated_by: ctx.userId,
            },
            { onConflict: "key" }
          ),
      ];
      if (parsed.data.defaultPalette && parsed.data.defaultEffect) {
        tasks.push(
          supabase
            .from("site_settings")
            .upsert(
              {
                key: "atmosphere_defaults",
                is_public: true,
                description: "Default site theme palette and atmospheric animation",
                value_json: {
                  defaultPalette: parsed.data.defaultPalette,
                  defaultEffect: parsed.data.defaultEffect,
                },
                updated_by: ctx.userId,
              },
              { onConflict: "key" }
            )
        );
      }
      await Promise.all(tasks);
      await logAdminActivity(supabase, ctx, {
        action: "settings.update",
        entityType: "site_settings",
      });
      return NextResponse.json({ ok: true });
    }
  }
}

export async function DELETE(
  request: Request,
  context: { params: Promise<{ resource: string }> }
) {
  const { resource } = await context.params;
  if (!VALID_RESOURCES.has(resource as AdminModuleSlug)) {
    return NextResponse.json({ error: "Unknown admin resource." }, { status: 404 });
  }

  const moduleSlug = resource as AdminModuleSlug;
  const deletableTableMap: Partial<Record<AdminModuleSlug, string>> = {
    vacancies: "vacancies",
    submissions: "employer_submissions",
    institutions: "institutions",
    categories: "career_categories",
    templates: "cv_templates",
    ads: "advertisements",
    affiliates: "affiliate_links",
    sponsored: "sponsored_listings",
  };

  const targetTable = deletableTableMap[moduleSlug];
  if (!targetTable) {
    return NextResponse.json({ error: "Delete not permitted on this resource." }, { status: 405 });
  }

  const auth = await requireAdminApiContext(moduleSlug);
  if (!auth.ok) {
    return NextResponse.json({ error: auth.message }, { status: auth.status });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = deleteBodySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Valid UUID id required." }, { status: 400 });
  }

  const { supabase, ctx } = auth;
  const { error } = await supabase.from(targetTable).delete().eq("id", parsed.data.id);
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });

  await logAdminActivity(supabase, ctx, {
    action: `${moduleSlug}.delete`,
    entityType: targetTable,
    entityId: parsed.data.id,
  });

  return NextResponse.json({ ok: true });
}
