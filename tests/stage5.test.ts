import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

import { POST as adminLoginPost } from "@/app/api/admin/login/route";
import {
  DELETE as adminResourceDelete,
  GET as adminResourceGet,
  POST as adminResourcePost,
} from "@/app/api/admin/resources/[resource]/route";
import {
  affiliateLinkAdminSchema,
  vacancyAdminSchema,
} from "@/lib/admin/validation";
import { canAccessAdminModule, canChangeUserRole } from "@/lib/security/rbac";

describe("Stage 5 Protected Admin Dashboard & Security Invariants", () => {
  it("fails closed on admin login and resource APIs when unconfigured or unauthenticated", async () => {
    const loginRes = await adminLoginPost(
      new Request("https://akhiltj.in/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: "admin@akhiltj.in", password: "test" }),
      })
    );
    expect([401, 403, 503]).toContain(loginRes.status);

    const overviewRes = await adminResourceGet(
      new Request("https://akhiltj.in/api/admin/resources/overview"),
      { params: Promise.resolve({ resource: "overview" }) }
    );
    expect([401, 403, 503]).toContain(overviewRes.status);

    const usersPost = await adminResourcePost(
      new Request("https://akhiltj.in/api/admin/resources/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: "00000000-0000-0000-0000-000000000001", role: "super_admin", is_active: true }),
      }),
      { params: Promise.resolve({ resource: "users" }) }
    );
    expect([401, 403, 503]).toContain(usersPost.status);

    const vacDelete = await adminResourceDelete(
      new Request("https://akhiltj.in/api/admin/resources/vacancies", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: "00000000-0000-0000-0000-000000000001" }),
      }),
      { params: Promise.resolve({ resource: "vacancies" }) }
    );
    expect([401, 403, 503]).toContain(vacDelete.status);

    const logsPost = await adminResourcePost(
      new Request("https://akhiltj.in/api/admin/resources/logs", {
        method: "POST",
        body: "{}",
      }),
      { params: Promise.resolve({ resource: "logs" }) }
    );
    expect(logsPost.status).toBe(405);
  });

  it("strictly enforces module-level RBAC and prevents self-role changes", () => {
    expect(canAccessAdminModule("moderator", "vacancies")).toBe(true);
    expect(canAccessAdminModule("moderator", "submissions")).toBe(true);
    expect(canAccessAdminModule("moderator", "users")).toBe(false);
    expect(canAccessAdminModule("moderator", "settings")).toBe(false);

    expect(canAccessAdminModule("admin", "ads")).toBe(true);
    expect(canAccessAdminModule("admin", "logs")).toBe(true);
    expect(canAccessAdminModule("admin", "settings")).toBe(false);

    expect(canAccessAdminModule("super_admin", "settings")).toBe(true);

    // Self-role escalation forbidden even for super_admin
    expect(canChangeUserRole("u1", "u1", "super_admin")).toBe(false);
    expect(canChangeUserRole("u1", "u2", "admin")).toBe(false);
    expect(canChangeUserRole("u1", "u2", "super_admin")).toBe(true);
  });

  it("validates admin vacancy & affiliate URLs against XSS schemes", () => {
    const badVacancy = vacancyAdminSchema.safeParse({
      slug: "bad-vacancy",
      title: "Bad Vacancy",
      category_id: "00000000-0000-0000-0000-000000000001",
      opportunity_type: "job",
      workplace_type: "onsite",
      country: "India",
      official_apply_url: "javascript:alert(1)",
      summary: "Summary long enough for schema.",
      description: "Description long enough for schema validation check.",
      status: "draft",
    });
    expect(badVacancy.success).toBe(false);

    const badAff = affiliateLinkAdminSchema.safeParse({
      slug: "bad-aff",
      title: "Conservation Kit",
      partner_name: "Partner",
      category: "Tools",
      destination_url: "data:text/html,xss",
      disclosure_text: "Affiliate Link disclosure text here.",
    });
    expect(badAff.success).toBe(false);
  });

  it("never references SUPABASE_SERVICE_ROLE_KEY inside admin client components", () => {
    const clientCode = readFileSync(
      path.resolve(process.cwd(), "src/components/admin/AdminDashboardClient.tsx"),
      "utf8"
    );
    const loginCode = readFileSync(
      path.resolve(process.cwd(), "src/components/admin/AdminLoginForm.tsx"),
      "utf8"
    );
    expect(clientCode).not.toContain("SUPABASE_SERVICE_ROLE_KEY");
    expect(loginCode).not.toContain("SUPABASE_SERVICE_ROLE_KEY");
  });
});
