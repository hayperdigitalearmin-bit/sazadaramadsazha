import { NextRequest, NextResponse } from "next/server";

export function middleware(request: NextRequest) {
  // The isolated Vercel demo project sets DEMO_MODE=1 and has no Supabase
  // environment variables. Keep customer, payment and admin routes unreachable.
  if (process.env.DEMO_MODE === "1") {
    const pathname = request.nextUrl.pathname;
    if (pathname === "/") {
      const target = request.nextUrl.clone();
      target.pathname = "/demo";
      target.search = "";
      return NextResponse.rewrite(target);
    }

    if (
      pathname === "/admin" || pathname.startsWith("/admin/") ||
      pathname === "/order" || pathname.startsWith("/order/") ||
      pathname === "/pay" || pathname.startsWith("/pay/") ||
      pathname === "/api" || pathname.startsWith("/api/")
    ) {
      const target = request.nextUrl.clone();
      target.pathname = "/demo";
      target.search = "";
      return NextResponse.redirect(target, 307);
    }
  }

  const orderId = request.nextUrl.searchParams.get("order_id");
  if (request.nextUrl.pathname === "/" && orderId) {
    const target = request.nextUrl.clone();
    target.pathname = "/pay";
    return NextResponse.rewrite(target);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/admin/:path*", "/order/:path*", "/pay/:path*", "/api/:path*"],
};
