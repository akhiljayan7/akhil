import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

import { POST as submitEmployerPost } from "@/app/api/employers/submit/route";
import {
  employerSubmissionSchema,
  getDeadlineStatus,
  isSafeHttpUrl,
  OPPORTUNITY_TYPES,
} from "@/lib/careers/validation";
import { HERITAGE_CAREER_GUIDES, OFFICIAL_SECTOR_BODIES } from "@/lib/careers/resources-data";

describe("Stage 3 Heritage Careers Platform Logic & Security", () => {
  it("supports jobs, internships, fellowships, scholarships, volunteering, FSJ, and BFD", () => {
    const values = OPPORTUNITY_TYPES.map((o) => o.value);
    expect(values).toEqual(
      expect.arrayContaining([
        "job",
        "internship",
        "fellowship",
        "scholarship",
        "volunteering",
        "fsj",
        "bfd",
      ])
    );
  });

  it("blocks unsafe URL schemes and allows http/https only", () => {
    expect(isSafeHttpUrl("https://icom.museum/jobs")).toBe(true);
    expect(isSafeHttpUrl("http://museum.example.org/apply")).toBe(true);
    expect(isSafeHttpUrl("javascript:alert(1)")).toBe(false);
    expect(isSafeHttpUrl("data:text/html,<script>alert(1)</script>")).toBe(false);
    expect(isSafeHttpUrl("ftp://example.org")).toBe(false);
    expect(isSafeHttpUrl("")).toBe(false);
  });

  it("calculates deadline countdown statuses accurately", () => {
    const ref = new Date("2026-12-15T10:00:00Z");

    expect(getDeadlineStatus(null, true, ref).status).toBe("rolling");
    expect(getDeadlineStatus("2026-12-10", false, ref).status).toBe("expired");
    expect(getDeadlineStatus("2026-12-15", false, ref)).toMatchObject({
      status: "urgent",
      daysRemaining: 0,
      label: "Closes today",
    });
    expect(getDeadlineStatus("2026-12-25", false, ref)).toMatchObject({
      status: "urgent",
      daysRemaining: 10,
    });
    expect(getDeadlineStatus("2027-02-01", false, ref).status).toBe("active");
  });

  it("validates employer submissions strictly and rejects unconfirmed or unsafe payloads", () => {
    const valid = employerSubmissionSchema.safeParse({
      organisationName: "Staatliche Museen Test Archive",
      contactName: "Dr. Elena Weber",
      contactEmail: "careers@museum.example.org",
      organisationWebsite: "https://museum.example.org",
      title: "FSJ Kultur Conservation Assistant",
      categorySlug: "conservation",
      opportunityType: "fsj",
      workplaceType: "onsite",
      country: "Germany",
      city: "Berlin",
      salaryText: "EUR 450 monthly allowance",
      deadlineAt: "2027-03-31",
      isRollingDeadline: false,
      officialApplyUrl: "https://museum.example.org/fsj-apply",
      description:
        "Twelve-month voluntary cultural year assisting paper and manuscript preventive conservation teams.",
      wantsSponsoredUpgrade: false,
      confirmationAuthentic: true,
      websiteHoneypot: "",
    });
    expect(valid.success).toBe(true);

    const unsafeUrl = employerSubmissionSchema.safeParse({
      ...(valid.success ? valid.data : {}),
      officialApplyUrl: "javascript:alert(document.cookie)",
    });
    expect(unsafeUrl.success).toBe(false);

    const unconfirmed = employerSubmissionSchema.safeParse({
      ...(valid.success ? valid.data : {}),
      confirmationAuthentic: false,
    });
    expect(unconfirmed.success).toBe(false);
  });

  it("handles POST /api/employers/submit safely for valid, invalid, and honeypot inputs", async () => {
    const badReq = new Request("http://localhost/api/employers/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: "Too short" }),
    });
    const badRes = await submitEmployerPost(badReq);
    expect(badRes.status).toBe(400);

    const honeypotReq = new Request("http://localhost/api/employers/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        organisationName: "Bot Org",
        contactName: "Spam Bot",
        contactEmail: "spam@example.com",
        title: "FSJ Assistant",
        categorySlug: "museums",
        opportunityType: "fsj",
        workplaceType: "onsite",
        country: "Germany",
        deadlineAt: "",
        isRollingDeadline: true,
        officialApplyUrl: "https://example.com/apply",
        description: "Automated spam payload that should not persist anywhere in database.",
        confirmationAuthentic: true,
        websiteHoneypot: "http://spam-link.example",
      }),
    });
    const honeypotRes = await submitEmployerPost(honeypotReq);
    const honeypotJson = await honeypotRes.json();
    expect(honeypotRes.status).toBe(200);
    expect(honeypotJson.persisted).toBe(false);

    const goodReq = new Request("http://localhost/api/employers/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        organisationName: "National Heritage Archive",
        contactName: "Curator Lead",
        contactEmail: "hr@archive.example.org",
        title: "Archival Preservation Fellowship",
        categorySlug: "archives",
        opportunityType: "fellowship",
        workplaceType: "hybrid",
        country: "India",
        city: "Thrissur",
        deadlineAt: "2027-04-30",
        isRollingDeadline: false,
        officialApplyUrl: "https://archive.example.org/fellowships",
        description:
          "Six-month research fellowship documenting palm-leaf manuscripts and institutional archive records.",
        confirmationAuthentic: true,
        websiteHoneypot: "",
      }),
    });
    const goodRes = await submitEmployerPost(goodReq);
    const goodJson = await goodRes.json();
    expect([201, 202]).toContain(goodRes.status);
    expect(goodJson.ok).toBe(true);
    expect(goodJson.referenceCode).toMatch(/^SUB-/);
  });

  it("includes curated career guides and verified official sector links", () => {
    expect(HERITAGE_CAREER_GUIDES.length).toBeGreaterThanOrEqual(4);
    expect(OFFICIAL_SECTOR_BODIES.every((org) => isSafeHttpUrl(org.url))).toBe(true);
  });

  it("enforces server-only guard on env.server.ts", () => {
    const content = readFileSync(path.resolve(process.cwd(), "src/lib/env.server.ts"), "utf8");
    expect(content).toContain('import "server-only"');
  });
});
