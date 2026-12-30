import { createServerClient } from "@supabase/ssr";
import { NextRequest, NextResponse } from "next/server";

export async function middleware(request: NextRequest) {
  // Preserve the existing order deep-link rewrite.
  if (request.nextUrl.pathname === "/" && request.nextUrl.searchParams.has("order_id")) {
    const target = request.nextUrl.clone();
    target.pathname = "/pay";
    return NextResponse.rewrite(target);
  }

  const pathname = request.nextUrl.pathname;
  const isAdminRoute = pathname === "/admin" || pathname.startsWith("/admin/");
  const isPartnerRoute = pathname === "/partner" || pathname.startsWith("/partner/");
  const isProtectedRoute =
    isAdminRoute ||
    isPartnerRoute ||
    pathname === "/dashboard" || pathname.startsWith("/dashboard/") ||
    pathname === "/account" || pathname.startsWith("/account/");

  if (!isProtectedRoute) return NextResponse.next();

  let response = NextResponse.next({ request });
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

  if (!url || !key) {
    const target = request.nextUrl.clone();
    target.pathname = "/login";
    target.searchParams.set("next", pathname);
    target.searchParams.set("reason", "configuration");
    return NextResponse.redirect(target);
  }

  const supabase = createServerClient(url, key, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
      },
    },
  });

  // Verify the JWT; never trust a session read from cookies alone.
  const { data: claimsData } = await supabase.auth.getClaims();
  const userId = claimsData?.claims?.sub;

  if (!userId) {
    const target = request.nextUrl.clone();
    target.pathname = "/login";
    target.searchParams.set("next", pathname);
    return NextResponse.redirect(target);
  }

  if (isAdminRoute || isPartnerRoute) {
    const { data: profile } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", userId)
      .maybeSingle();

    const role = profile?.role;
    const allowed = isAdminRoute
      ? role === "admin"
      : role === "admin" || role === "designer" || role === "marketer";

    if (!allowed) {
      const target = request.nextUrl.clone();
      target.pathname = "/forbidden";
      target.search = "";
      return NextResponse.redirect(target);
    }
  }

  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)"],
};
