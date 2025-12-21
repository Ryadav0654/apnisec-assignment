import { NextRequest, NextResponse } from "next/server";
import { rateLimiters, getUserIp } from "../utils/rateLimitConfig";

export function withRateLimit(
  req: NextRequest,
  limiterKey: keyof typeof rateLimiters = "default"
) {
  const limiter = rateLimiters[limiterKey];
  const clientIp = getUserIp(req);
  const key = `${limiterKey}:${clientIp}`;

  const result = limiter.check(key);

  const headers = {
    "X-RateLimit-Limit": limiter["config"].limit.toString(),
    "X-RateLimit-Remaining": result.remaining.toString(),
    "X-RateLimit-Reset": Math.ceil(result.resetTime / 1000).toString(),
  };

  if (!result.allowed) {
    return NextResponse.json(
      { success: false, error: "Too many requests" },
      { status: 429, headers }
    );
  }

  return { headers };
}
