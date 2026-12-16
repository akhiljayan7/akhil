import Script from "next/script";
import { getPublicEnv } from "@/lib/env";
import { PUBLIC_FEATURE_FLAGS } from "@/lib/feature-flags";
import { isValidAdSenseClientId } from "@/lib/monetisation/repository";

export function AdSenseScript() {
  if (!PUBLIC_FEATURE_FLAGS.showAdsAndSponsors) {
    return null;
  }

  const env = getPublicEnv();
  if (!env.NEXT_PUBLIC_ENABLE_ADSENSE || !isValidAdSenseClientId(env.NEXT_PUBLIC_ADSENSE_CLIENT_ID)) {
    return null;
  }

  return (
    <Script
      id="google-adsense-script"
      async
      strategy="afterInteractive"
      crossOrigin="anonymous"
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${env.NEXT_PUBLIC_ADSENSE_CLIENT_ID}`}
    />
  );
}
