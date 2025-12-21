import { NextRequest } from "next/server";
import { UserRepository } from "@/backend/repositories/userRepository";
import { AuthService } from "@/backend/services/authService";
import { AuthHandler } from "@/backend/handlers/authHandler";
import prisma from "@/lib/prisma";
import { EmailService } from "@/backend/services/emailService";
import { verifyAccessToken } from "@/backend/middlewares/verifyToken";
import { errorResponse } from "@/backend/utils/errorResponse";

const userRepo = new UserRepository(prisma);
const emailService = new EmailService();
const authService = new AuthService(userRepo, emailService);
const authHandler = new AuthHandler(authService);

export async function POST(req: NextRequest) {
  try {
    const { userId } = verifyAccessToken(req);
    return await authHandler.logout(userId);
  } catch (error) {
    return errorResponse(error);
  }
}
