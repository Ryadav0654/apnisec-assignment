import { NextRequest } from "next/server";
import { UserRepository } from "@/backend/repositories/userRepository";
import { AuthService } from "@/backend/services/authService";
import { AuthHandler } from "@/backend/handlers/authHandler";
import prisma from "@/lib/prisma";
import { EmailService } from "@/backend/services/emailService";

const userRepo = new UserRepository(prisma);
const emailService = new EmailService();
const authService = new AuthService(userRepo, emailService);
const authHandler = new AuthHandler(authService);

export async function POST(req: NextRequest) {
  return authHandler.refreshToken(req);
}
