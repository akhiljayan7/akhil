import Link from "next/link";
import { ExternalLink, Globe, Image as ImageIcon, PlayCircle } from "lucide-react";
import { isSafeHttpUrl } from "@/lib/careers/validation";
import { getPublicEnv } from "@/lib/env";
import {
  type AdPlacement,
  getActiveAdsForPlacement,
  getMonetisationControls,
  isValidAdSenseClientId,
} from "@/lib/monetisation/repository";
import { ROUTES } from "@/lib/routes";

interface AdSlotBannerProps {
  placement: AdPlacement;
  showPreviewPlaceholder?: boolean;
  mediaKind?: "photo" | "video" | "any";
  placeholderTitle?: string;
  placeholderHint?: string;
}

function extractYouTubeEmbedUrl(rawUrl: string | null): string | null {
  if (!rawUrl || !isSafeHttpUrl(rawUrl)) return null;
  try {
    const u = new URL(rawUrl);
    const host = u.hostname.toLowerCase().replace(/^www\./, "");
    let id: string | null = null;
    if (host === "youtu.be") {
      id = u.pathname.split("/").filter(Boolean)[0] ?? null;
    } else if (host === "youtube.com" || host === "m.youtube.com" || host === "youtube-nocookie.com") {
      if (u.pathname === "/watch") {
        id = u.searchParams.get("v");
      } else if (
        u.pathname.startsWith("/shorts/") ||
        u.pathname.startsWith("/live/") ||
        u.pathname.startsWith("/embed/")
      ) {
        id = u.pathname.split("/").filter(Boolean)[1] ?? null;
      }
    }
    if (!id || !/^[a-zA-Z0-9_-]{6,20}$/.test(id)) return null;
    return `https://www.youtube-nocookie.com/embed/${id}?rel=0`;
  } catch {
    return null;
  }
}

function isLikelyImageUrl(rawUrl: string | null): boolean {
  if (!rawUrl || !isSafeHttpUrl(rawUrl)) return false;
  if (extractYouTubeEmbedUrl(rawUrl)) return false;
  try {
    const pathname = new URL(rawUrl).pathname.toLowerCase();
    if (/\.(html?|php|aspx?|jsp)$/i.test(pathname)) return false;
    return true;
  } catch {
    return false;
  }
}

function formatHostname(rawUrl: string): string {
  try {
    return new URL(rawUrl).hostname.replace(/^www\./, "");
  } catch {
    return "External Website";
  }
}

export async function AdSlotBanner({
  placement,
  showPreviewPlaceholder = false,
  mediaKind = "any",
  placeholderTitle = "Sponsored photo, YouTube, or external web space",
  placeholderHint = "Supports YouTube videos, MP4 clips, partner photos, external feature links, or Google AdSense via Admin → Advertisements.",
}: AdSlotBannerProps) {
  const [controls, ads] = await Promise.all([
    getMonetisationControls(),
    getActiveAdsForPlacement(placement),
  ]);

  const directAd = ads.find((ad) => ad.network !== "adsense");
  if (directAd) {
    const rawVideo = directAd.video_url && isSafeHttpUrl(directAd.video_url) ? directAd.video_url : null;
    const rawImage = directAd.image_url && isSafeHttpUrl(directAd.image_url) ? directAd.image_url : null;
    const rawTarget =
      directAd.target_url && isSafeHttpUrl(directAd.target_url) ? directAd.target_url : null;

    const youtubeEmbedUrl =
      extractYouTubeEmbedUrl(rawVideo) ??
      extractYouTubeEmbedUrl(rawTarget) ??
      extractYouTubeEmbedUrl(rawImage);

    const safeDirectVideoUrl =
      rawVideo && !extractYouTubeEmbedUrl(rawVideo) ? rawVideo : null;

    const safeImageUrl = rawImage && isLikelyImageUrl(rawImage) ? rawImage : null;

    const safeTargetUrl =
      rawTarget ?? (rawImage && !isLikelyImageUrl(rawImage) ? rawImage : null);

    return (
      <aside
        aria-label={directAd.disclosure_label}
        className="colourful-card no-print rounded-[16px] p-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#6e6e6e]">
          <span className="font-medium text-black">
            {directAd.disclosure_label}
            {directAd.sponsor_name ? ` · ${directAd.sponsor_name}` : ""}
          </span>
          <Link href={ROUTES.disclosures} className="underline hover:text-black">
            Disclosure
          </Link>
        </div>

        {youtubeEmbedUrl ? (
          <div className="mt-3 overflow-hidden rounded-[12px] border border-black/[0.08] bg-black">
            <iframe
              src={youtubeEmbedUrl}
              title={directAd.title}
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="aspect-video w-full border-0"
            />
          </div>
        ) : safeDirectVideoUrl ? (
          <div className="mt-3 overflow-hidden rounded-[12px] border border-black/[0.08] bg-black">
            <video
              controls
              playsInline
              preload="metadata"
              poster={safeImageUrl ?? undefined}
              className="aspect-video w-full object-cover"
            >
              <source src={safeDirectVideoUrl} />
            </video>
          </div>
        ) : safeImageUrl ? (
          safeTargetUrl ? (
            <a
              href={safeTargetUrl}
              target="_blank"
              rel="noopener noreferrer sponsored"
              className="mt-3 block overflow-hidden rounded-[12px] border border-black/[0.08]"
            >
              <img
                src={safeImageUrl}
                alt={directAd.title}
                className="aspect-[16/9] max-h-[340px] w-full object-cover"
              />
            </a>
          ) : (
            <div className="mt-3 overflow-hidden rounded-[12px] border border-black/[0.08]">
              <img
                src={safeImageUrl}
                alt={directAd.title}
                className="aspect-[16/9] max-h-[340px] w-full object-cover"
              />
            </div>
          )
        ) : safeTargetUrl ? (
          <a
            href={safeTargetUrl}
            target="_blank"
            rel="noopener noreferrer sponsored"
            className="mt-3 flex flex-col gap-3 rounded-[12px] border border-black/[0.08] bg-white/85 p-4 text-black no-underline transition hover:border-black/25 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex min-w-0 items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-emerald-50 text-[var(--accent-forest)]">
                <Globe size={18} aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-[11px] font-semibold tracking-wide text-[#475569] uppercase">
                  {formatHostname(safeTargetUrl)}
                </p>
                <p className="mt-0.5 truncate text-sm font-bold text-black">{directAd.title}</p>
                <p className="mt-0.5 truncate text-xs text-[#64748b]">{safeTargetUrl}</p>
              </div>
            </div>
            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-[10px] bg-black px-3.5 py-2 text-xs font-semibold text-white">
              <span>Open Website</span>
              <ExternalLink size={12} aria-hidden="true" />
            </span>
          </a>
        ) : null}

        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm font-medium text-black">{directAd.title}</p>
          {safeTargetUrl ? (
            <a
              href={safeTargetUrl}
              target="_blank"
              rel="noopener noreferrer sponsored"
              className="inline-flex items-center gap-1.5 rounded-[8px] bg-black px-3.5 py-1.5 text-xs font-medium text-white no-underline hover:bg-black/80"
            >
              <span>Visit Link</span>
              <ExternalLink size={12} aria-hidden="true" />
            </a>
          ) : null}
        </div>
      </aside>
    );
  }

  const env = getPublicEnv();
  const adsenseAd = ads.find((ad) => ad.network === "adsense" && ad.adsense_slot_id);
  if (
    controls.adsenseEnabled &&
    env.NEXT_PUBLIC_ENABLE_ADSENSE &&
    isValidAdSenseClientId(env.NEXT_PUBLIC_ADSENSE_CLIENT_ID) &&
    adsenseAd?.adsense_slot_id
  ) {
    return (
      <aside
        aria-label="Advertisement"
        className="colourful-card no-print min-h-[120px] rounded-[16px] p-4 text-center"
      >
        <p className="mb-2 text-[11px] font-medium text-[#6e6e6e]">{adsenseAd.disclosure_label}</p>
        <ins
          className="adsbygoogle block"
          data-ad-client={env.NEXT_PUBLIC_ADSENSE_CLIENT_ID}
          data-ad-slot={adsenseAd.adsense_slot_id}
          data-ad-format="auto"
          data-full-width-responsive="true"
        />
      </aside>
    );
  }

  if (!showPreviewPlaceholder) {
    return null;
  }

  return (
    <aside
      aria-label="Reserved advertisement and media space"
      className="colourful-card no-print rounded-[16px] border border-dashed border-black/20 p-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#6e6e6e]">
        <span className="font-medium text-black">
          {mediaKind === "video"
            ? "Sponsored & Trending Video Space"
            : mediaKind === "photo"
              ? "Sponsored Photo, External Web & Ad Space"
              : "Sponsored Media Space"}
        </span>
        <Link href={ROUTES.disclosures} className="underline hover:text-black">
          Ad Disclosure
        </Link>
      </div>

      <div className="mt-3 flex min-h-[160px] flex-col items-center justify-center rounded-[10px] border border-black/[0.06] bg-white px-5 py-7 text-center">
        {mediaKind === "video" ? (
          <PlayCircle size={28} strokeWidth={1.5} className="text-black/60" aria-hidden="true" />
        ) : (
          <ImageIcon size={28} strokeWidth={1.5} className="text-black/60" aria-hidden="true" />
        )}
        <p className="mt-2.5 text-sm font-semibold tracking-[-0.02em] text-black">
          {placeholderTitle}
        </p>
        <p className="mt-1 max-w-md text-xs leading-relaxed text-[#6e6e6e]">{placeholderHint}</p>
        <div className="mt-4 flex flex-wrap justify-center gap-4 text-xs">
          <Link href={ROUTES.employers} className="font-medium text-black underline underline-offset-4">
            Sponsor / Partner Inquiry →
          </Link>
          <Link href={ROUTES.adminLogin} className="text-[#6e6e6e] hover:text-black">
            Manage in Admin
          </Link>
        </div>
      </div>
    </aside>
  );
}
