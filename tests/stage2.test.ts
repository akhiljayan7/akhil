import { describe, expect, it } from "vitest";
import { existsSync } from "node:fs";
import path from "node:path";
import { HERITAGE_CAREER_CATEGORIES } from "@/data/career-categories";
import { VERIFIED_PORTFOLIO } from "@/data/verified-profile";
import { ROUTES, SITE_URL } from "@/lib/routes";
import {
  ADMIN_MODULES,
  canAccessAdminDashboard,
  canChangeUserRole,
  hasMinRole,
} from "@/lib/security/rbac";

describe("Stage 2 Platform Architecture & Verified Portfolio Integrity", () => {
  it("keeps a single canonical domain akhiltj.in and defines all 10 required routes", () => {
    expect(SITE_URL).toBe("https://akhiltj.in");
    expect(Object.values(ROUTES)).toEqual(
      expect.arrayContaining([
        "/",
        "/portfolio",
        "/careers",
        "/careers/jobs",
        "/careers/cv-builder",
        "/careers/letter-builder",
        "/careers/resources",
        "/careers/employers",
        "/admin/login",
        "/admin/dashboard",
      ])
    );
  });

  it("includes verified portfolio identity, education, ICOM, Vazhachal, PAMA, Deccan College, and ASSF", () => {
    expect(VERIFIED_PORTFOLIO.fullName).toBe("Akhil Thattaruparambil Jayan");
    expect(VERIFIED_PORTFOLIO.education.some((e) => e.degree === "MA Museology")).toBe(true);
    expect(
      VERIFIED_PORTFOLIO.memberships.some((m) =>
        m.organisation.includes("International Council of Museums")
      )
    ).toBe(true);
    expect(
      VERIFIED_PORTFOLIO.experience.some((e) => e.organisation.includes("Deccan College"))
    ).toBe(true);
    expect(
      VERIFIED_PORTFOLIO.experience.some((e) =>
        e.organisation.includes("Acharya Shanti Sagar Foundation")
      )
    ).toBe(true);
    expect(
      VERIFIED_PORTFOLIO.projects.some((p) => p.title.includes("Vazhachal Forest Museum"))
    ).toBe(true);
    expect(
      VERIFIED_PORTFOLIO.projects.some((p) => p.title.includes("Uṭuppum Uṭalum"))
    ).toBe(true);

    const portraitFile = path.resolve(process.cwd(), "public/images/akhil-portrait.jpg");
    expect(existsSync(portraitFile)).toBe(true);
  });

  it("verifies core CV dossier and preserves optional archive placeholders safely", () => {
    expect(VERIFIED_PORTFOLIO.downloadableCv.verificationStatus).toBe("verified");
    expect(VERIFIED_PORTFOLIO.assfManuscriptPlaceholder.verificationStatus).toBe(
      "placeholder_needs_confirmation"
    );
    expect(
      VERIFIED_PORTFOLIO.publications.some((p) => p.verificationStatus === "verified")
    ).toBe(true);
    expect(
      VERIFIED_PORTFOLIO.publications.some(
        (p) => p.verificationStatus === "placeholder_needs_confirmation"
      )
    ).toBe(true);
    expect(
      VERIFIED_PORTFOLIO.photography.some(
        (p) => p.verificationStatus === "placeholder_needs_confirmation"
      )
    ).toBe(true);
  });

  it("covers all 8 heritage career sectors without inventing vacancy listings", () => {
    expect(HERITAGE_CAREER_CATEGORIES.map((c) => c.slug)).toEqual([
      "museums",
      "archaeology",
      "conservation",
      "cultural-heritage",
      "archives",
      "libraries",
      "creative-industries",
      "heritage-research",
    ]);
  });

  it("enforces strict RBAC and prevents self-role changes", () => {
    expect(ADMIN_MODULES).toHaveLength(14);
    expect(canAccessAdminDashboard("candidate")).toBe(false);
    expect(canAccessAdminDashboard("employer")).toBe(false);
    expect(canAccessAdminDashboard("moderator")).toBe(true);
    expect(canAccessAdminDashboard("super_admin")).toBe(true);

    expect(hasMinRole("admin", "super_admin")).toBe(false);
    expect(canChangeUserRole("admin-1", "admin-1", "super_admin")).toBe(false);
    expect(canChangeUserRole("admin-1", "user-2", "admin")).toBe(false);
    expect(canChangeUserRole("super-1", "user-2", "super_admin")).toBe(true);
  });
});
