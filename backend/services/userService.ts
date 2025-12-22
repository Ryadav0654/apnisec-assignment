import { NextRequest } from "next/server";
import { UserRepository } from "../repositories/userRepository";
import type { User } from "@/generated/prisma/client";

export class UserService {
  constructor(private userRepo: UserRepository) {}

  async create(data: Omit<User, "id" | "createdAt" | "updatedAt">) {
    return this.userRepo.create(data);
  }

  async getUser(userId: string) {
    return this.userRepo.findById(userId);
  }

  async updateRefreshToken(userId: string, refreshToken: string) {
    return this.userRepo.updateRefreshToken(userId, refreshToken);
  }

  async updateUserProfile(avatar: string, userId: string) {
    return this.userRepo.updateProfile(avatar, userId);
  }
}
