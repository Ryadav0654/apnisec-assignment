import type { IssueRepository } from "../repositories/issueRepository";
import type { Issue, IssueType } from "@/generated/prisma/client";
import { EmailService } from "./emailService";
import { mapIssueType } from "../utils/issueTypeMapped";

export class IssueService {
  constructor(
    private issueRepo: IssueRepository,
    private emailService: EmailService
  ) {}

  async createIssue(
    data: Omit<Issue, "id" | "createdAt" | "updatedAt">,
    userEmail: string
  ) {
    const issue = await this.issueRepo.create(data);
    await this.emailService.sendIssueCreatedEmail(userEmail, {
      type: issue.type,
      title: issue.title,
      description: issue.description,
    });

    return issue;
  }

  async getsUserIssue(userId: string, query: { type?: string }) {
    const issueType: IssueType | undefined = mapIssueType(query.type);
    return this.issueRepo.findByUserId(userId, issueType);
  }
  async getIssue(issueId: string) {
    return this.issueRepo.findById(issueId);
  }

  async deleteIssue(issueId: string) {
    return this.issueRepo.delete(issueId);
  }
  async updateIssue(
    body: { priority: string; status: string },
    issueId: string
  ) {
    return this.issueRepo.update(body.priority, body.status, issueId);
  }
}
