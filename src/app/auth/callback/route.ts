import { NextResponse } from "next/server";
import { ROUTES } from "@/lib/routes";
import { sanitizeRelativeRedirect } from "@/lib/security/redirect";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function GET(request: Request) {
  const requestUrl = new URL(request.url);
  const code = requestUrl.searchParams.get("code");
  const nextPath = sanitizeRelativeRedirect(
    requestUrl.searchParams.get("next"),
    ROUTES.careersAccount
  );

  if (code) {
    const supabase = await createSupabaseServerClient();
    if (supabase) {
      const { error } = await supabase.auth.exchangeCodeForSession(code);
      if (!error) {
        return NextResponse.redirect(new URL(nextPath, requestUrl.origin));
      }
    }
  }

  return NextResponse.redirect(
    new URL(`${ROUTES.careersAccount}?auth_error=callback`, requestUrl.origin)
  );
}
