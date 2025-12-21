import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { withRateLimit } from "./backend/middlewares/rateLimit";

const PROTECTED_PAGES = ["/dashboard", "/profile"];

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname.startsWith("/api")) {
    const rateLimit = withRateLimit(request);
    if (rateLimit instanceof NextResponse) {
      return rateLimit;
    }

    return NextResponse.next({
      headers: rateLimit.headers,
    });
  }

  const isProtectedPage = PROTECTED_PAGES.some((route) =>
    pathname.startsWith(route)
  );

  if (isProtectedPage) {
    const accessToken = request.cookies.get("token")?.value;

    if (!accessToken) {
      return NextResponse.redirect(new URL("/login", request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/api/:path*", "/dashboard/:path*", "/profile/:path*"],
};
