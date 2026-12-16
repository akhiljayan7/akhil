import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

import { GET as getHealth } from "@/app/api/health/route";
import {
  getNextHeritageTrackIndex,
  KERALA_HERITAGE_TRACKS,
} from "@/lib/audio/kerala-heritage-tracks";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";

function collectTsFiles(dir: string): string[] {
  const results: string[] = [];
  for (const entry of readdirSync(dir)) {
    const full = path.join(dir, entry);
    const stat = statSync(full);
    if (stat.isDirectory()) {
      results.push(...collectTsFiles(full));
    } else if (full.endsWith(".ts") || full.endsWith(".tsx")) {
      results.push(full);
    }
  }
  return results;
}

describe("Stage 9 Platform QA, SEO & Security Regression Audit", () => {
  it("generates robots.txt blocking admin, api, auth, and affiliate redirect routes", () => {
    const cfg = robots();
    expect(cfg.sitemap).toBe("https://akhiltj.in/sitemap.xml");
    const rule = Array.isArray(cfg.rules) ? cfg.rules[0] : cfg.rules;
    expect(rule?.disallow).toEqual(
      expect.arrayContaining(["/admin/", "/api/", "/auth/", "/go/"])
    );
  });

  it("generates canonical sitemap.xml URLs on akhiltj.in excluding private routes", async () => {
    const entries = await sitemap();
    const urls = entries.map((e) => e.url);
    expect(urls).toEqual(
      expect.arrayContaining([
        "https://akhiltj.in",
        "https://akhiltj.in/portfolio",
        "https://akhiltj.in/careers",
        "https://akhiltj.in/careers/jobs",
        "https://akhiltj.in/careers/cv-builder",
        "https://akhiltj.in/careers/letter-builder",
        "https://akhiltj.in/careers/resources",
        "https://akhiltj.in/careers/employers",
        "https://akhiltj.in/disclosures",
        "https://akhiltj.in/privacy",
        "https://akhiltj.in/terms",
        "https://akhiltj.in/acknowledgements",
      ])
    );
    expect(urls.some((u) => u.includes("/admin"))).toBe(false);
    expect(urls.some((u) => u.includes("/api"))).toBe(false);
  });

  it("returns clean health check payload without leaking secrets", async () => {
    const res = await getHealth();
    expect(res.status).toBe(200);
    const json = await res.json();
    expect(json.ok).toBe(true);
    expect(json.domain).toBe("akhiltj.in");
    expect(JSON.stringify(json)).not.toContain("SERVICE_ROLE");
  });

  it("never imports env.server or SUPABASE_SERVICE_ROLE_KEY inside any client component", () => {
    const componentFiles = collectTsFiles(path.resolve(process.cwd(), "src/components"));
    for (const file of componentFiles) {
      const content = readFileSync(file, "utf8");
      expect(content).not.toContain("SUPABASE_SERVICE_ROLE_KEY");
      expect(content).not.toContain("env.server");
    }
  });

  it("verifies security headers and CSP directives exist in next.config.ts", () => {
    const configSrc = readFileSync(path.resolve(process.cwd(), "next.config.ts"), "utf8");
    expect(configSrc).toContain("Strict-Transport-Security");
    expect(configSrc).toContain("X-Frame-Options");
    expect(configSrc).toContain("Content-Security-Policy");
    expect(configSrc).toContain("noindex, nofollow, noarchive");
  });

  it("provides 6 synced Wikimedia Commons Kerala/Indian heritage music tracks and excludes Heritage Advisor", () => {
    expect(KERALA_HERITAGE_TRACKS).toHaveLength(6);
    for (const track of KERALA_HERITAGE_TRACKS) {
      expect(track.audioUrl).toMatch(/^https:\/\/upload\.wikimedia\.org\/wikipedia\/commons\//);
      expect(track.license.length).toBeGreaterThan(2);
    }
    expect(getNextHeritageTrackIndex(0)).toBe(1);
    expect(getNextHeritageTrackIndex(5)).toBe(0);

    const srcFiles = collectTsFiles(path.resolve(process.cwd(), "src"));
    for (const file of srcFiles) {
      const content = readFileSync(file, "utf8");
      expect(content.toLowerCase()).not.toContain("heritage advisor");
    }
  });

  it("includes all generated heritage images and atmospheric effects cleanly", () => {
    const expectedImages = [
      "akhil-portrait.jpg",
      "akhiltj-mark.png",
      "hero-vazhachal-rainforest.jpg",
      "conservation-manuscripts-studio.jpg",
      "heritage-museum-gallery.jpg",
      "kerala-monsoon-courtyard.jpg",
    ];
    for (const filename of expectedImages) {
      expect(statSync(path.resolve(process.cwd(), "public/images", filename)).size).toBeGreaterThan(
        10_000
      );
    }

    const atmosphereSrc = readFileSync(
      path.resolve(process.cwd(), "src/components/layout/AtmosphericEffects.tsx"),
      "utf8"
    );
    expect(atmosphereSrc).toContain('"rain"');
    expect(atmosphereSrc).toContain('"snow"');
    expect(atmosphereSrc).toContain('"petals"');
    expect(atmosphereSrc).toContain('"fireflies"');
    expect(atmosphereSrc).toContain('"off"');
  });
});
