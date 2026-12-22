import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import manifest from "@/app/manifest";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";

describe("Clean Static Starter (akhiltj.in)", () => {
  it("keeps minimal SEO routes pointing to akhiltj.in", () => {
    const robotsCfg = robots();
    expect(robotsCfg.sitemap).toBe("https://akhiltj.in/sitemap.xml");

    const sitemapEntries = sitemap();
    expect(sitemapEntries).toHaveLength(1);
    expect(sitemapEntries[0]?.url).toBe("https://akhiltj.in");

    const manifestCfg = manifest();
    expect(manifestCfg.short_name).toBe("Akhil T J");
    expect(manifestCfg.start_url).toBe("/");
  });

  it("removes all old admin, careers, and database modules", () => {
    const root = process.cwd();
    expect(existsSync(path.join(root, "src/app/admin"))).toBe(false);
    expect(existsSync(path.join(root, "src/app/careers"))).toBe(false);
    expect(existsSync(path.join(root, "src/app/api"))).toBe(false);
    expect(existsSync(path.join(root, "src/app/portfolio"))).toBe(false);

    const homeSrc = readFileSync(path.join(root, "src/app/page.tsx"), "utf8");
    expect(homeSrc).toContain("Akhil T J");
  });
});
