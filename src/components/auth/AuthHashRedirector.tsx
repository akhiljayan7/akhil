"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser";

export function AuthHashRedirector() {
  const pathname = usePathname() || "/";
  const router = useRouter();

  useEffect(() => {
    if (typeof window === "undefined") return;
    const rawHash = window.location.hash;
    if (!rawHash || !rawHash.includes("access_token=")) return;

    const params = new URLSearchParams(rawHash.slice(1));
    const accessToken = params.get("access_token");
    const refreshToken = params.get("refresh_token");
    const type = params.get("type");

    if (!accessToken || !refreshToken) return;
    if (type !== "invite" && type !== "recovery" && type !== "signup") return;

    const supabase = createSupabaseBrowserClient();
    if (!supabase) return;

    void supabase.auth
      .setSession({
        access_token: accessToken,
        refresh_token: refreshToken,
      })
      .then(({ error }) => {
        window.history.replaceState(null, "", window.location.pathname + window.location.search);
        if (!error && (type === "invite" || type === "recovery") && pathname !== "/auth/set-password") {
          router.replace("/auth/set-password");
        }
      });
  }, [pathname, router]);

  return null;
}
