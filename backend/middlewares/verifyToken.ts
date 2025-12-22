import jwt, { JwtPayload } from "jsonwebtoken";
import { AuthError } from "../errors/authError";
import { NextRequest } from "next/server";

export type AccessTokenPayload = {
  userId: string;
  email: string;
};
export type RefreshTokenPayload = {
  userId: string;
};

export function verifyAccessToken(request: NextRequest): AccessTokenPayload {
  try {
    const token =
      request.headers.get("Authorization")?.split(" ")[1] ||
      request.headers.get("cookie")?.split("token=")[1]?.split(";")[0];

    if (!token) {
      throw new AuthError("Unauthorized!");
    }
    const payload = jwt.verify(token, process.env.JWTSECRET!) as JwtPayload;

    if (!payload || typeof payload !== "object" || !payload.userId) {
      throw new AuthError("Invalid token payload");
    }

    return {
      userId: payload.userId as string,
      email: payload.email as string,
    };
  } catch {
    throw new AuthError("Invalid or expired token");
  }
}

export function verifyRefreshToken(refreshToken: string): RefreshTokenPayload {
  try {
    const payload = jwt.verify(
      refreshToken,
      process.env.JWTREFRESHSECRET!
    ) as JwtPayload;

    if (!payload || typeof payload !== "object" || !payload.userId) {
      throw new AuthError("Invalid refresh token payload");
    }

    return {
      userId: payload.userId as string,
    };
  } catch {
    throw new AuthError("Invalid or expired token");
  }
}
