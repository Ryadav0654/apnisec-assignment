import { UserRepository } from "@/backend/repositories/userRepository";
import { UserService } from "@/backend/services/userService";
import { UserHandler } from "@/backend/handlers/userHandler";
import prisma from "@/lib/prisma";
import { INextRequest } from "@/types/type";

const userRepo = new UserRepository(prisma);
const userService = new UserService(userRepo);
const userHandler = new UserHandler(userService);

export async function GET(req: INextRequest) {
  return await userHandler.getUser(req);
}
