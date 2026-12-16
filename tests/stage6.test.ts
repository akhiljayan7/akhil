import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

import { GET as getAlertsApi, POST as postAlertsApi } from "@/app/api/account/alerts/route";
import { GET as getSavedApi, POST as postSavedApi } from "@/app/api/account/saved-jobs/route";
import { POST as registerApi } from "@/app/api/account/register/route";
import { POST as cronAlertsPost } from "@/app/api/cron/send-alerts/route";
import { matchVacanciesForAlert, type JobAlertCriterion } from "@/lib/careers/alert-matcher";
import { sanitizeRelativeRedirect } from "@/lib/security/redirect";
import type { VacancyWithRelations } from "@/types/careers";

describe("Stage 6 Supabase Auth, Saved Jobs, Alerts & Open-Redirect Security", () => {
  it("prevents open-redirect attacks on auth callback next parameter", () => {
    expect(sanitizeRelativeRedirect("/careers/account", "/")).toBe("/careers/account");
    expect(sanitizeRelativeRedirect("/careers/jobs?type=fsj", "/")).toBe(
      "/careers/jobs?type=fsj"
    );
    expect(sanitizeRelativeRedirect("//evil.com/phish", "/careers/account")).toBe(
      "/careers/account"
    );
    expect(sanitizeRelativeRedirect("https://evil.com", "/careers/account")).toBe(
      "/careers/account"
    );
    expect(sanitizeRelativeRedirect("/\\evil.com", "/careers/account")).toBe(
      "/careers/account"
    );
    expect(sanitizeRelativeRedirect("javascript:alert(1)", "/careers/account")).toBe(
      "/careers/account"
    );
  });

  it("matches job alerts accurately against published vacancies", () => {
    const alert: JobAlertCriterion = {
      id: "al-1",
      user_id: "u-1",
      name: "German Conservation & FSJ",
      keywords: "manuscript",
      category_slugs: ["conservation"],
      opportunity_types: ["fsj", "fellowship"],
      countries: ["Germany"],
      frequency: "weekly",
      is_active: true,
      last_sent_at: "2026-12-01T00:00:00Z",
    };

    const sample: VacancyWithRelations[] = [
      {
        id: "v-match",
        slug: "manuscript-fsj-berlin",
        title: "FSJ Manuscript Conservation",
        institution_id: null,
        institution_name: "State Library",
        institution_name_override: null,
        category_id: "c1",
        category_slug: "conservation",
        opportunity_type: "fsj",
        employment_mode: "stipend",
        workplace_type: "onsite",
        country: "Germany",
        city: "Berlin",
        region: "Europe",
        salary_text: null,
        salary_min: null,
        salary_max: null,
        salary_currency: null,
        deadline_at: "2027-02-01",
        is_rolling_deadline: false,
        official_apply_url: "https://example.org",
        source_attribution: null,
        summary: "Manuscript care",
        description: "Paper and manuscript care.",
        requirements: null,
        languages_required: [],
        experience_level: null,
        is_sponsored: false,
        sponsor_label: null,
        status: "published",
        published_at: "2026-12-10T00:00:00Z",
        created_by: null,
        updated_by: null,
        created_at: "2026-12-10T00:00:00Z",
        updated_at: "2026-12-10T00:00:00Z",
      },
      {
        id: "v-old",
        slug: "old-manuscript",
        title: "Old Manuscript Fellowship",
        institution_id: null,
        institution_name: "State Library",
        institution_name_override: null,
        category_id: "c1",
        category_slug: "conservation",
        opportunity_type: "fellowship",
        employment_mode: "stipend",
        workplace_type: "onsite",
        country: "Germany",
        city: "Munich",
        region: "Europe",
        salary_text: null,
        salary_min: null,
        salary_max: null,
        salary_currency: null,
        deadline_at: "2027-02-01",
        is_rolling_deadline: false,
        official_apply_url: "https://example.org",
        source_attribution: null,
        summary: "Manuscript care",
        description: "Paper and manuscript care.",
        requirements: null,
        languages_required: [],
        experience_level: null,
        is_sponsored: false,
        sponsor_label: null,
        status: "published",
        published_at: "2026-11-15T00:00:00Z", // before last_sent_at
        created_by: null,
        updated_by: null,
        created_at: "2026-11-15T00:00:00Z",
        updated_at: "2026-11-15T00:00:00Z",
      },
    ];

    const matched = matchVacanciesForAlert(alert, sample);
    expect(matched.map((v) => v.id)).toEqual(["v-match"]);
  });

  it("fails closed on protected candidate endpoints and cron alert trigger", async () => {
    const reg = await registerApi(
      new Request("https://akhiltj.in/api/account/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fullName: "Test", email: "t@example.com", password: "password123" }),
      })
    );
    expect([400, 503]).toContain(reg.status);

    const savedGet = await getSavedApi();
    expect([401, 503]).toContain(savedGet.status);

    const savedPost = await postSavedApi(
      new Request("https://akhiltj.in/api/account/saved-jobs", {
        method: "POST",
        body: "{}",
      })
    );
    expect([401, 503]).toContain(savedPost.status);

    const alertsGet = await getAlertsApi();
    expect([401, 503]).toContain(alertsGet.status);

    const alertsPost = await postAlertsApi(
      new Request("https://akhiltj.in/api/account/alerts", {
        method: "POST",
        body: "{}",
      })
    );
    expect([401, 503]).toContain(alertsPost.status);

    const cronRes = await cronAlertsPost(
      new Request("https://akhiltj.in/api/cron/send-alerts", { method: "POST" })
    );
    expect([401, 503]).toContain(cronRes.status);
  });

  it("keeps bootstrap_super_admin.sql free of hardcoded credentials", () => {
    const sql = readFileSync(
      path.resolve(process.cwd(), "supabase/bootstrap_super_admin.sql"),
      "utf8"
    );
    expect(sql).toContain("REPLACE_WITH_VERIFIED_ADMIN_EMAIL");
    expect(sql).not.toMatch(/encrypted_password|password\s*[:=]/i);
    expect(sql).toContain("FROM auth.users");
  });
});
