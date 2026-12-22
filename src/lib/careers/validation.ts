import { z } from "zod";

export function isSafeHttpUrl(raw: string): boolean {
  try {
    const parsed = new URL(raw);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

export const safeHttpUrlSchema = z
  .string()
  .trim()
  .refine((val) => isSafeHttpUrl(val), {
    message: "Enter a valid URL starting with https:// or http://.",
  });

export function extractYouTubeEmbedUrl(raw: string): string | null {
  try {
    const url = new URL(raw.trim());
    const host = url.hostname.toLowerCase().replace(/^www\./, "");
    let videoId: string | null = null;

    if (host === "youtu.be") {
      videoId = url.pathname.split("/").filter(Boolean)[0] ?? null;
    } else if (host === "youtube.com" || host === "m.youtube.com") {
      if (url.pathname.startsWith("/watch")) {
        videoId = url.searchParams.get("v");
      } else if (url.pathname.startsWith("/embed/") || url.pathname.startsWith("/shorts/")) {
        videoId = url.pathname.split("/")[2] ?? null;
      }
    }

    if (videoId && /^[a-zA-Z0-9_-]{6,15}$/.test(videoId)) {
      return `https://www.youtube-nocookie.com/embed/${videoId}`;
    }
    return null;
  } catch {
    return null;
  }
}

export function formatHumanDate(isoDate: string): string {
  const parsed = new Date(`${isoDate}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) {
    return isoDate;
  }
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(parsed);
}

export function isSearchListingUrl(rawUrl: string): boolean {
  try {
    const u = new URL(rawUrl.trim());
    const host = u.hostname.toLowerCase();
    const pathAndQuery = `${u.pathname}${u.search}`.toLowerCase();
    if (host.includes("indeed.") && (pathAndQuery.includes("/jobs") || pathAndQuery.includes("q="))) {
      return true;
    }
    if (host.includes("linkedin.com") && pathAndQuery.includes("/jobs/search")) {
      return true;
    }
    if (host.includes("google.") || host.includes("naukri.") || pathAndQuery.includes("/search?")) {
      return true;
    }
    return false;
  } catch {
    return false;
  }
}

export function getDeadlineStatus(
  deadlineAt: string | null,
  isRolling: boolean
): { status: "rolling" | "urgent" | "active" | "expired"; label: string } {
  if (!deadlineAt) {
    return {
      status: "rolling",
      label: isRolling ? "Rolling deadline" : "Open until filled",
    };
  }
  const parsed = new Date(`${deadlineAt}T23:59:59Z`);
  if (Number.isNaN(parsed.getTime())) {
    return { status: "rolling", label: deadlineAt };
  }
  const humanDate = formatHumanDate(deadlineAt);
  const now = new Date();
  const startToday = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  const diffDays = Math.ceil((parsed.getTime() - startToday) / 86_400_000) - 1;

  if (diffDays < 0) return { status: "expired", label: `Closed ${humanDate}` };
  if (diffDays === 0) return { status: "urgent", label: "Closes today" };
  if (diffDays <= 14) {
    return {
      status: "urgent",
      label: `Closes in ${diffDays} day${diffDays === 1 ? "" : "s"} (${humanDate})`,
    };
  }
  return { status: "active", label: `Closes ${humanDate}` };
}
