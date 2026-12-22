import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import manifest from "@/app/manifest";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import { HERITAGE_JOB_BOARDS } from "@/data/job-boards";
import { PROFILE } from "@/data/profile";

describe("Akhil T J Studio Platform (akhiltj.in)", () => {
  it("keeps SEO routes pointing cleanly to akhiltj.in across /, /portfolio, and /jobs", () => {
    const robotsCfg = robots();
    expect(robotsCfg.sitemap).toBe("https://akhiltj.in/sitemap.xml");

    const sitemapEntries = sitemap();
    expect(sitemapEntries.map((entry) => entry.url)).toEqual([
      "https://akhiltj.in",
      "https://akhiltj.in/portfolio",
      "https://akhiltj.in/jobs",
    ]);

    const manifestCfg = manifest();
    expect(manifestCfg.short_name).toBe("Akhil T J");
    expect(manifestCfg.start_url).toBe("/");
    expect(manifestCfg.theme_color).toBe("#09090b");
  });

  it("keeps clean static routes and excludes removed admin/database/unwanted copy", () => {
    const root = process.cwd();
    expect(existsSync(path.join(root, "src/app/admin"))).toBe(false);
    expect(existsSync(path.join(root, "src/app/careers"))).toBe(false);
    expect(existsSync(path.join(root, "src/app/api"))).toBe(false);
    expect(existsSync(path.join(root, "src/app/portfolio/page.tsx"))).toBe(true);
    expect(existsSync(path.join(root, "src/app/jobs/page.tsx"))).toBe(true);
    expect(existsSync(path.join(root, "public/images/akhil-portrait.jpg"))).toBe(true);

    const homeSrc = readFileSync(path.join(root, "src/app/page.tsx"), "utf8");
    const portfolioSrc = readFileSync(path.join(root, "src/app/portfolio/page.tsx"), "utf8");
    const profileSrc = readFileSync(path.join(root, "src/data/profile.ts"), "utf8");

    expect(homeSrc).toContain("PROFILE.shortName");
    expect(portfolioSrc).toContain("PROFILE.fullName");
    expect(profileSrc.toLowerCase()).not.toContain("6th position");
    expect(portfolioSrc.toLowerCase()).not.toContain("6th position");
    expect(PROFILE.email).toBe("akhiltj03@gmail.com");
    expect(HERITAGE_JOB_BOARDS.length).toBeGreaterThanOrEqual(10);
  });
});
