import Link from "next/link";
import { ExternalLink, Image as ImageIcon, PlayCircle } from "lucide-react";
import { isSafeHttpUrl } from "@/lib/careers/validation";
import { getPublicEnv } from "@/lib/env";
import { PUBLIC_FEATURE_FLAGS } from "@/lib/feature-flags";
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

function getEmbedVideoUrl(rawUrl: string): string | null {
  try {
    const parsed = new URL(rawUrl);
    const host = parsed.hostname.replace(/^www\./, "").toLowerCase();

    if (host === "youtu.be") {
      const id = parsed.pathname.split("/").filter(Boolean)[0];
      return id ? `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}` : null;
    }

    if (host === "youtube.com" || host === "m.youtube.com" || host === "youtube-nocookie.com") {
      if (parsed.pathname.startsWith("/watch")) {
        const id = parsed.searchParams.get("v");
        return id ? `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}` : null;
      }
      const parts = parsed.pathname.split("/").filter(Boolean);
      if ((parts[0] === "shorts" || parts[0] === "embed" || parts[0] === "live") && parts[1]) {
        return `https://www.youtube-nocookie.com/embed/${encodeURIComponent(parts[1])}`;
      }
    }

    if (host === "vimeo.com" || host === "player.vimeo.com") {
      const parts = parsed.pathname.split("/").filter(Boolean);
      const id = parts[parts.length - 1];
      if (id && /^\d+$/.test(id)) {
        return `https://player.vimeo.com/video/${id}`;
      }
    }
  } catch {
    return null;
  }

  return null;
}

export async function AdSlotBanner({
  placement,
  showPreviewPlaceholder = false,
  mediaKind = "any",
  placeholderTitle = "Sponsored photo or video space",
  placeholderHint = "Reserved inline placement for partner photos, Google AdSense, YouTube videos, or trending clips. Configured in Admin under Advertisements.",
}: AdSlotBannerProps) {
  if (!PUBLIC_FEATURE_FLAGS.showAdsAndSponsors) {
    return null;
  }

  const [controls, ads] = await Promise.all([
    getMonetisationControls(),
    getActiveAdsForPlacement(placement),
  ]);

  const directAd = ads.find((ad) => ad.network !== "adsense");
  if (directAd) {
    const safeVideoUrl = directAd.video_url && isSafeHttpUrl(directAd.video_url) ? directAd.video_url : null;
    const embedVideoUrl = safeVideoUrl ? getEmbedVideoUrl(safeVideoUrl) : null;
    const safeImageUrl = directAd.image_url && isSafeHttpUrl(directAd.image_url) ? directAd.image_url : null;
    const safeTargetUrl =
      directAd.target_url && isSafeHttpUrl(directAd.target_url) ? directAd.target_url : null;

    return (
      <aside
        aria-label={directAd.disclosure_label}
        className="colourful-card no-print my-6 rounded-[14px] p-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
          <span className="font-medium text-[var(--text-ink)]">
            {directAd.disclosure_label}
            {directAd.sponsor_name ? ` - ${directAd.sponsor_name}` : ""}
          </span>
          <Link href={ROUTES.disclosures} className="underline hover:text-[var(--text-ink)]">
            Disclosure
          </Link>
        </div>

        {embedVideoUrl ? (
          <div className="mt-3 overflow-hidden rounded-[10px] border border-black/[0.06] bg-black">
            <iframe
              src={embedVideoUrl}
              title={directAd.title}
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="aspect-video w-full border-0"
            />
          </div>
        ) : safeVideoUrl ? (
          <div className="mt-3 overflow-hidden rounded-[10px] border border-black/[0.06] bg-black">
            <video
              controls
              playsInline
              preload="metadata"
              poster={safeImageUrl ?? undefined}
              className="aspect-video w-full object-cover"
            >
              <source src={safeVideoUrl} />
            </video>
          </div>
        ) : safeImageUrl ? (
          safeTargetUrl ? (
            <a
              href={safeTargetUrl}
              target="_blank"
              rel="noopener noreferrer sponsored"
              className="mt-3 block overflow-hidden rounded-[10px] border border-black/[0.06]"
            >
              <img
                src={safeImageUrl}
                alt={directAd.title}
                className="aspect-[16/9] max-h-[340px] w-full object-cover"
              />
            </a>
          ) : (
            <div className="mt-3 overflow-hidden rounded-[10px] border border-black/[0.06]">
              <img
                src={safeImageUrl}
                alt={directAd.title}
                className="aspect-[16/9] max-h-[340px] w-full object-cover"
              />
            </div>
          )
        ) : null}

        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            {safeVideoUrl && safeImageUrl ? (
              <img
                src={safeImageUrl}
                alt={`${directAd.title} thumbnail`}
                className="h-11 w-16 shrink-0 rounded-[6px] border border-black/[0.08] object-cover"
              />
            ) : null}
            <p className="text-sm font-medium text-[var(--text-ink)]">{directAd.title}</p>
          </div>
          {safeTargetUrl ? (
            <a
              href={safeTargetUrl}
              target="_blank"
              rel="noopener noreferrer sponsored"
              className="heritage-accent-pill inline-flex items-center gap-1.5 rounded-[8px] px-3.5 py-1.5 text-xs font-semibold no-underline hover:opacity-90"
            >
              <span>Visit sponsor</span>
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
        className="studio-tile no-print my-6 min-h-[120px] rounded-[12px] p-4 text-center"
      >
        <p className="mb-2 text-[11px] font-medium text-[var(--text-muted)]">{adsenseAd.disclosure_label}</p>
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
      className="colourful-card no-print rounded-[16px] border border-dashed border-[var(--border-strong)] p-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
        <span className="font-medium text-[var(--text-ink)]">
          {mediaKind === "video"
            ? "Sponsored & Trending Video Space"
            : mediaKind === "photo"
              ? "Sponsored Photo & Display Ad Space"
              : "Sponsored Media Space"}
        </span>
        <Link href={ROUTES.disclosures} className="underline hover:text-[var(--text-ink)]">
          Ad Disclosure
        </Link>
      </div>

      <div className="mt-3 flex min-h-[160px] flex-col items-center justify-center rounded-[10px] border border-[var(--border-stone)] bg-[var(--bg-stone)] px-5 py-7 text-center">
        {mediaKind === "video" ? (
          <PlayCircle size={28} strokeWidth={1.5} className="text-[var(--text-muted)]" aria-hidden="true" />
        ) : (
          <ImageIcon size={28} strokeWidth={1.5} className="text-[var(--text-muted)]" aria-hidden="true" />
        )}
        <p className="mt-2.5 text-sm font-semibold tracking-[-0.02em] text-[var(--text-ink)]">
          {placeholderTitle}
        </p>
        <p className="mt-1 max-w-md text-xs leading-relaxed text-[var(--text-muted)]">
          {placeholderHint}
        </p>
        <div className="mt-4 flex flex-wrap justify-center gap-4 text-xs">
          <Link href={ROUTES.employers} className="font-medium text-[var(--text-ink)] underline underline-offset-4">
            Sponsor and partner inquiry
          </Link>
          <Link href={ROUTES.adminLogin} className="text-[var(--text-muted)] hover:text-[var(--text-ink)]">
            Manage in admin
          </Link>
        </div>
      </div>
    </aside>
  );
}
