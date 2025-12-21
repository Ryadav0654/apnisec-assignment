import { RateLimiter } from "@/backend/utils/rateLimiter";
import { NextRequest } from "next/server";

export const rateLimiters = {
  default: new RateLimiter({
    limit: 100,
    windowMs: 15 * 60 * 1000,
  }),

  //   auth: new RateLimiter({
  //     limit: 20,
  //     windowMs: 15 * 60 * 1000,
  //   }),
};

export const getUserIp = (req: NextRequest) => {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0] || "unknown";

  return `ip:${ip}`;
};
