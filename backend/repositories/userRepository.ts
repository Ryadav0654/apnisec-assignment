import type { PrismaClient, User } from "@/generated/prisma/client";

export class UserRepository {
  constructor(private prisma: PrismaClient) {}

  async create(data: Omit<User, "id" | "createdAt" | "updatedAt">) {
    return this.prisma.user.create({ data });
  }

  async findById(userId: string) {
    return this.prisma.user.findUnique({
      where: {
        id: userId,
      },
      select: {
        email: true,
        name: true,
        avatar: true,
      },
    });
  }

  async findByEmail(email: string) {
    return this.prisma.user.findUnique({
      where: {
        email: email,
      },
      select: {
        id: true,
        email: true,
        name: true,
        avatar: true,
      },
    });
  }
  async findByEmailLogin(email: string) {
    return this.prisma.user.findUnique({
      where: {
        email: email,
      },
      select: {
        id: true,
        email: true,
        password: true,
      },
    });
  }

  async updateRefreshToken(userId: string, refreshToken: string | null) {
    return this.prisma.user.update({
      where: {
        id: userId,
      },
      data: {
        refreshToken: refreshToken,
      },
    });
  }

  async getRefreshToken(userId: string) {
    return this.prisma.user.findUnique({
      where: {
        id: userId,
      },
      select: {
        id: true,
        email: true,
        refreshToken: true,
      },
    });
  }

  async updateProfile(avatar: string, userId: string) {
    return this.prisma.user.update({
      where: {
        id: userId,
      },
      data: {
        avatar: avatar,
      },
    });
  }
}
