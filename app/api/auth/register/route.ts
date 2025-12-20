import { NextRequest } from "next/server";
import { UserRepository } from "@/backend/repositories/userRepository";
import { AuthService } from "@/backend/services/authService";
import { AuthHandler } from "@/backend/handlers/authHandler";
import prisma from "@/lib/prisma";

const userRepo = new UserRepository(prisma);
const authService = new AuthService(userRepo);
const authHandler = new AuthHandler(authService);

export async function POST(req: NextRequest) {
  return authHandler.register(req);
}
