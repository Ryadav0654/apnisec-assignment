import { NextRequest } from "next/server";
import { UserRepository } from "@/backend/repositories/userRepository";
import { AuthService } from "@/backend/services/authService";
import { AuthHandler } from "@/backend/handlers/authHandler";
import prisma from "@/lib/prisma";
import { INextRequest } from "@/types/type";

const userRepo = new UserRepository(prisma);
const authService = new AuthService(userRepo);
const authHandler = new AuthHandler(authService);

export async function POST(req: INextRequest) {
  const userId = "5ac1ab9a-e7cd-43b0-8b35-111e55fb7bf5";
  if (!userId) {
    throw new Error("Unauthorized!");
  }
  return await authHandler.logout(userId);
}
