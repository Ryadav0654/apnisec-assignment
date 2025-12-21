import type { PrismaClient, Issue, IssueType } from "@/generated/prisma/client";

export class IssueRepository {
  constructor(private prisma: PrismaClient) {}

  async create(data: Omit<Issue, "id" | "createdAt" | "updatedAt">) {
    return this.prisma.issue.create({ data });
  }

  async findByUserId(userId: string, type?: IssueType) {
    return this.prisma.issue.findMany({
      where: {
        userId,
        ...(type && { type }),
      },
      orderBy: {
        createdAt: "desc",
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
