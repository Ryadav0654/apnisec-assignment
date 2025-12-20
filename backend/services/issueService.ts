import { getPriority } from "os";
import type { IssueRepository } from "../repositories/issueRepository";
import type { Issue } from "@/generated/prisma/client";
// enum TYPE {
//   CLOUD_SECURITY = "Cloud Security",
//   REDTEAM_ASSESSMENT = "Redteam Assessment",
//   VAPT = "VAPT",
// }

// interface IIssue {
//   title: string;
//   description: string;
//   userId: string;
//   type: TYPE;
//   priority?: string;
//   status?: string;
// }
export class IssueService {
  constructor(private issueRepo: IssueRepository) {}

  async createIssue(data: Omit<Issue, "id" | "createdAt" | "updatedAt">) {
    return this.issueRepo.create(data);
  }

  async getsUserIssue(userId: string) {
    return this.issueRepo.findByUserId(userId);
  }

  async updateIssue(
    body: { priority: string; status: string },
    issueId: string
  ) {
    return this.issueRepo.update(body.priority, body.status, issueId);
  }
}
