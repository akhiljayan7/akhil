import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

import { GET as getAdsTxt } from "@/app/ads.txt/route";
import { POST as postServiceInquiry } from "@/app/api/monetisation/service-inquiry/route";
import { POST as postTrackEvent } from "@/app/api/monetisation/track/route";
import { GET as getAffiliateRedirect } from "@/app/go/[slug]/route";
import {
  formatAdsTxtRecord,
  isValidAdSenseClientId,
} from "@/lib/monetisation/repository";

describe("Stage 8 Monetisation, AdSense, Affiliates & Disclosures", () => {
  it("validates AdSense client IDs and formats ads.txt records cleanly", () => {
    expect(isValidAdSenseClientId("ca-pub-1234567890123456")).toBe(true);
    expect(isValidAdSenseClientId("pub-123")).toBe(false);
    expect(isValidAdSenseClientId("ca-pub-xss<script>")).toBe(false);

    expect(formatAdsTxtRecord("ca-pub-1234567890123456")).toBe(
      "google.com, pub-1234567890123456, DIRECT, f08c47fec0942fa0\n"
    );
    expect(formatAdsTxtRecord("invalid")).toBeNull();
  });

  it("serves /ads.txt as plain text and returns 404 for unknown /go/[slug]", async () => {
    const adsRes = await getAdsTxt();
    expect(adsRes.status).toBe(200);
    expect(adsRes.headers.get("content-type")).toContain("text/plain");

    const goRes = await getAffiliateRedirect(
      new Request("https://akhiltj.in/go/not-configured"),
      { params: Promise.resolve({ slug: "not-configured" }) }
    );
    expect(goRes.status).toBe(404);
  });

  it("validates analytics track events and paid CV review inquiries strictly", async () => {
    const badTrack = await postTrackEvent(
      new Request("https://akhiltj.in/api/monetisation/track", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ eventType: "arbitrary_xss" }),
      })
    );
    expect(badTrack.status).toBe(400);

    const okTrack = await postTrackEvent(
      new Request("https://akhiltj.in/api/monetisation/track", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ eventType: "affiliate_click", path: "/careers/resources" }),
      })
    );
    expect(okTrack.status).toBe(200);

    const badInquiry = await postServiceInquiry(
      new Request("https://akhiltj.in/api/monetisation/service-inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fullName: "A", email: "not-an-email" }),
      })
    );
    expect(badInquiry.status).toBe(400);

    const okInquiry = await postServiceInquiry(
      new Request("https://akhiltj.in/api/monetisation/service-inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: "Candidate Tester",
          email: "candidate@example.org",
          serviceType: "cv_review",
          targetRoleOrProgramme: "Assistant Curator, European Museum",
          notes: "Applying next month.",
          honeypot: "",
        }),
      })
    );
    expect([201, 202]).toContain(okInquiry.status);
    const json = await okInquiry.json();
    expect(json.ok).toBe(true);
    expect(json.referenceCode).toMatch(/^REV-/);
  });

  it("keeps personal portfolio completely free of ad slots", () => {
    const portfolioSrc = readFileSync(
      path.resolve(process.cwd(), "src/app/portfolio/page.tsx"),
      "utf8"
    );
    expect(portfolioSrc).not.toContain("AdSlotBanner");
    expect(portfolioSrc).not.toContain("adsbygoogle");
  });
});
