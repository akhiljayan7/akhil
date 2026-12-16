import Script from "next/script";
import { getPublicEnv } from "@/lib/env";
import { isValidAdSenseClientId } from "@/lib/monetisation/repository";

export function AdSenseScript() {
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
