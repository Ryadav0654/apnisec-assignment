import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { withRateLimit } from "./backend/middlewares/rateLimit";

export function proxy(request: NextRequest) {
  const rateLimit = withRateLimit(request);

  if (rateLimit instanceof NextResponse) {
    return rateLimit;
  }

  return NextResponse.next({
    headers: rateLimit.headers,
  });
}

export const config = {
  matcher: "/api/:path*",
};
