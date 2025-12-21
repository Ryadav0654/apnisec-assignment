import { NextRequest } from "next/server";
import { UserRepository } from "@/backend/repositories/userRepository";
import { UserService } from "@/backend/services/userService";
import { UserHandler } from "@/backend/handlers/userHandler";
import { verifyAccessToken } from "@/backend/middlewares/verifyToken";
import prisma from "@/lib/prisma";
import { errorResponse } from "@/backend/utils/errorResponse";

const userRepo = new UserRepository(prisma);
const userService = new UserService(userRepo);
const userHandler = new UserHandler(userService);

export async function GET(req: NextRequest) {
  try {
    const { userId } = verifyAccessToken(req);
    return await userHandler.getUser(userId);
  } catch (error) {
    return errorResponse(error);
  }
}
