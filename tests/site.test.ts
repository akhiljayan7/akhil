import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import manifest from "@/app/manifest";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import { HERITAGE_JOB_BOARDS } from "@/data/job-boards";
import { PROFILE } from "@/data/profile";
import { extractYouTubeEmbedUrl, isSafeHttpUrl } from "@/lib/careers/validation";

describe("Akhil T J Studio Platform (akhiltj.in)", () => {
  it("keeps SEO routes pointing cleanly to akhiltj.in across /, /portfolio, and /jobs", () => {
    const robotsCfg = robots();
    expect(robotsCfg.sitemap).toBe("https://akhiltj.in/sitemap.xml");
    expect(robotsCfg.rules).toEqual([
      { userAgent: "*", allow: "/", disallow: ["/admin/", "/api/"] },
    ]);
    expect(existsSync(path.join(process.cwd(), "public/llms.txt"))).toBe(true);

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

  it("includes protected /admin routes and excludes removed /careers and unwanted claims", () => {
    const root = process.cwd();
    expect(existsSync(path.join(root, "src/app/careers"))).toBe(false);
    expect(existsSync(path.join(root, "src/app/admin/login/page.tsx"))).toBe(true);
    expect(existsSync(path.join(root, "src/app/admin/dashboard/page.tsx"))).toBe(true);
    expect(existsSync(path.join(root, "src/app/api/admin/login/route.ts"))).toBe(true);
    expect(existsSync(path.join(root, "src/app/api/admin/vacancies/route.ts"))).toBe(true);
    expect(existsSync(path.join(root, "src/app/api/admin/media/route.ts"))).toBe(true);
    expect(existsSync(path.join(root, "src/app/api/admin/studio/route.ts"))).toBe(true);
    expect(existsSync(path.join(root, "src/app/api/admin/upload/route.ts"))).toBe(true);
    expect(existsSync(path.join(root, "src/app/portfolio/page.tsx"))).toBe(true);
    expect(existsSync(path.join(root, "src/app/jobs/page.tsx"))).toBe(true);
    expect(existsSync(path.join(root, "public/images/akhil-portrait.jpg"))).toBe(true);

    const homeSrc = readFileSync(path.join(root, "src/app/page.tsx"), "utf8");
    const portfolioSrc = readFileSync(path.join(root, "src/app/portfolio/page.tsx"), "utf8");
    const jobsSrc = readFileSync(path.join(root, "src/app/jobs/page.tsx"), "utf8");
    const footerSrc = readFileSync(path.join(root, "src/components/SiteFooter.tsx"), "utf8");
    const profileSrc = readFileSync(path.join(root, "src/data/profile.ts"), "utf8");

    expect(homeSrc).not.toContain("uppercase");
    expect(portfolioSrc).not.toContain("uppercase");
    expect(jobsSrc).not.toContain("uppercase");
    expect(footerSrc).not.toContain("uppercase");

    expect(homeSrc).toContain("PROFILE.fullName");
    expect(portfolioSrc).toContain("PROFILE.fullName");
    expect(profileSrc.toLowerCase()).not.toContain("6th position");
    expect(portfolioSrc.toLowerCase()).not.toContain("6th position");
    expect(PROFILE.email).toBe("akhiltj03@gmail.com");
    expect(HERITAGE_JOB_BOARDS.length).toBeGreaterThanOrEqual(10);
  });

  it("validates URL safety and YouTube embed extraction", () => {
    expect(isSafeHttpUrl("https://akhiltj.in")).toBe(true);
    expect(isSafeHttpUrl("javascript:alert(1)")).toBe(false);
    expect(extractYouTubeEmbedUrl("https://youtu.be/dQw4w9WgXcQ")).toBe(
      "https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ"
    );
    expect(extractYouTubeEmbedUrl("https://www.youtube.com/watch?v=dQw4w9WgXcQ")).toBe(
      "https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ"
    );
    expect(extractYouTubeEmbedUrl("https://evil.com/embed/abc")).toBeNull();
  });
});
