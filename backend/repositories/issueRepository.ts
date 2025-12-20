import type { PrismaClient, Issue } from "@/generated/prisma/client";

export class IssueRepository {
  constructor(private prisma: PrismaClient) {}

  async create(data: Omit<Issue, "id" | "createdAt" | "updatedAt">) {
    return this.prisma.issue.create({ data });
  }

  async findByUserId(userId: string) {
    return this.prisma.issue.findMany({
      where: {
        userId: userId,
      },
    });
  }

  async findById(id: string) {
    return this.prisma.issue.findUnique({
      where: {
        id,
      },
    });
  }

  async delete(id: string) {
    return this.prisma.issue.delete({
      where: {
        id,
      },
    });
  }

  async update(priority: string, status: string, issueId: string) {
    return this.prisma.issue.update({
      where: {
        id: issueId,
      },
      data: {
        priority: priority,
        status: status,
      },
    });
  }
}
