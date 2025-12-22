import { UserHandler } from "@/backend/handlers/userHandler";
import { verifyAccessToken } from "@/backend/middlewares/verifyToken";
import { UserRepository } from "@/backend/repositories/userRepository";
import { UserService } from "@/backend/services/userService";
import prisma from "@/lib/prisma";
import { NextRequest } from "next/server";

const userRepo = new UserRepository(prisma);
const userService = new UserService(userRepo);
const userHandler = new UserHandler(userService);

export async function GET(req: NextRequest) {
  const { userId } = verifyAccessToken(req);
  return await userHandler.getUser(userId);
}

export async function PUT(req: NextRequest) {
  return await userHandler.updateProfile(req);
}
