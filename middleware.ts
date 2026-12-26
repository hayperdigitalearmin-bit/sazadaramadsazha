import { NextRequest, NextResponse } from "next/server";

export function middleware(request: NextRequest) {
  const orderId = request.nextUrl.searchParams.get("order_id");
  if (request.nextUrl.pathname === "/" && orderId) {
    const target = request.nextUrl.clone();
    target.pathname = "/pay";
    return NextResponse.rewrite(target);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/"],
};
