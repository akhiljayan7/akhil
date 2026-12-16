import Link from "next/link";
import { ExternalLink } from "lucide-react";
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
}

export async function AdSlotBanner({ placement }: AdSlotBannerProps) {
  const [controls, ads] = await Promise.all([
    getMonetisationControls(),
    getActiveAdsForPlacement(placement),
  ]);

  const directAd = ads.find((ad) => ad.network !== "adsense");
  if (directAd && directAd.target_url) {
    return (
      <aside
        aria-label={directAd.disclosure_label}
        className="no-print my-6 rounded-xl border border-[var(--accent-amber-border)] bg-[var(--accent-amber-bg)]/60 p-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
          <span className="font-mono-meta font-semibold tracking-wider text-[var(--accent-bronze)] uppercase">
            {directAd.disclosure_label}
            {directAd.sponsor_name ? ` · ${directAd.sponsor_name}` : ""}
          </span>
          <Link href={ROUTES.disclosures} className="text-[var(--text-muted)] underline">
            Disclosure
          </Link>
        </div>
        <a
          href={directAd.target_url}
          target="_blank"
          rel="noopener noreferrer sponsored"
          className="mt-2 flex items-center justify-between gap-3 text-sm font-semibold text-[var(--text-ink)] hover:text-[var(--accent-forest)] hover:underline"
        >
          <span>{directAd.title}</span>
          <ExternalLink size={14} aria-hidden="true" />
        </a>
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
        className="no-print my-6 min-h-[100px] rounded-xl border border-[var(--border-stone)] bg-[var(--bg-surface)] p-3 text-center"
      >
        <p className="mb-1 font-mono-meta text-[10px] tracking-wider text-[var(--text-muted)] uppercase">
          {adsenseAd.disclosure_label}
        </p>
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

  // Collapse cleanly when no active sponsor or AdSense campaign is enabled
  return null;
}
