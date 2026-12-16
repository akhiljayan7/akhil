import { createServerClient, type CookieOptions } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { ROUTES } from "@/lib/routes";

export async function middleware(request: NextRequest) {
  const host = request.headers.get("host") ?? request.nextUrl.hostname;
  const forwardedProto = request.headers.get("x-forwarded-proto");
  const isLocalHost =
    host.startsWith("localhost") || host.startsWith("127.0.0.1") || host.startsWith("[::1]");

  if (!isLocalHost && (forwardedProto === "http" || request.nextUrl.protocol === "http:")) {
    const httpsUrl = request.nextUrl.clone();
    httpsUrl.protocol = "https:";
    return NextResponse.redirect(httpsUrl, 301);
  }

  let response = NextResponse.next({ request });

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey) {
    // Fail-closed protection on /admin/dashboard even when Supabase env isn't configured yet
    if (request.nextUrl.pathname.startsWith(ROUTES.adminDashboard)) {
      const url = request.nextUrl.clone();
      url.pathname = ROUTES.adminLogin;
      url.searchParams.set("reason", "unconfigured");
      return NextResponse.redirect(url);
    }
    return response;
  }

  const supabase = createServerClient(supabaseUrl, supabaseAnonKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet: Array<{ name: string; value: string; options: CookieOptions }>) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) =>
          response.cookies.set(name, value, options)
        );
      },
    },
  });

  // Refresh session cookies via getUser() (server-verified)
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (request.nextUrl.pathname.startsWith(ROUTES.adminDashboard) && !user) {
    const url = request.nextUrl.clone();
    url.pathname = ROUTES.adminLogin;
    return NextResponse.redirect(url);
  }

  return response;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
