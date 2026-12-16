import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const root = process.cwd();

describe("Stage 10 GitHub & Vercel Deployment Preparation", () => {
  it("provides a valid minimal vercel.json configured for Next.js", () => {
    const raw = readFileSync(path.join(root, "vercel.json"), "utf8");
    const parsed = JSON.parse(raw) as { $schema?: string; framework?: string };
    expect(parsed.$schema).toBe("https://openapi.vercel.sh/vercel.json");
    expect(parsed.framework).toBe("nextjs");
    expect(raw).not.toContain("SUPABASE_SERVICE_ROLE_KEY");
  });

  it("configures GitHub Actions CI workflow with lint, typecheck, test, and build", () => {
    const ciPath = path.join(root, ".github/workflows/ci.yml");
    expect(existsSync(ciPath)).toBe(true);
    const ci = readFileSync(ciPath, "utf8");
    expect(ci).toContain("npm ci");
    expect(ci).toContain("npm run lint");
    expect(ci).toContain("npm run typecheck");
    expect(ci).toContain("npm test");
    expect(ci).toContain("npm run build");
  });

  it("ignores environment files, Vercel local state, keys, and private user documents", () => {
    const gitignore = readFileSync(path.join(root, ".gitignore"), "utf8");
    const requiredRules = [
      "node_modules/",
      ".next/",
      "next-env.d.ts",
      "*.tsbuildinfo",
      ".env",
      ".env*.local",
      "*.pem",
      "*.key",
      ".vercel",
      "private-docs/",
      "uploads/",
      "*.pdf",
    ];
    for (const rule of requiredRules) {
      expect(gitignore).toContain(rule);
    }
  });

  it("keeps .env.example free of live credentials and aligned with required keys", () => {
    const envExample = readFileSync(path.join(root, ".env.example"), "utf8");
    expect(envExample).toContain("NEXT_PUBLIC_SITE_URL=https://akhiltj.in");
    expect(envExample).toContain("NEXT_PUBLIC_SUPABASE_URL=");
    expect(envExample).toContain("NEXT_PUBLIC_SUPABASE_ANON_KEY=");
    expect(envExample).toMatch(/^SUPABASE_SERVICE_ROLE_KEY=\s*$/m);
    expect(envExample).toMatch(/^CRON_SECRET=\s*$/m);
    expect(envExample).not.toMatch(/eyJ[A-Za-z0-9_-]{15,}/);
  });

  it("includes README.md and deployment checklist protecting DNS and go-live approval", () => {
    const readmePath = path.join(root, "README.md");
    const checklistPath = path.join(root, "docs/DEPLOYMENT_CHECKLIST.md");
    expect(existsSync(readmePath)).toBe(true);
    expect(existsSync(checklistPath)).toBe(true);

    const readme = readFileSync(readmePath, "utf8");
    expect(readme).toContain("akhiltj.in");
    expect(readme).toContain("/portfolio");
    expect(readme).toContain("/careers");
    expect(readme).toContain("/admin/dashboard");

    const checklist = readFileSync(checklistPath, "utf8");
    expect(checklist).toContain("0001_core_auth_and_roles.sql");
    expect(checklist).toContain("0006_vacancy_search_functions.sql");
    expect(checklist).toContain("Do not change DNS records or publish to production");
    expect(checklist).toContain("https://akhiltj.in/auth/callback");
  });
});
