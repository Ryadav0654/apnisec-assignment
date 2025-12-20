import { INextRequest } from "@/types/type";
import { NextRequest, NextResponse } from "next/server";
import { IssueService } from "../services/issueService";
import { errorResponse } from "../utils/errorResponse";
import { IssueValidator } from "../validators/issueValidator";

export class IssueHandler {
  constructor(private issueService: IssueService) {}

  async create(req: NextRequest, userId: string) {
    try {
      const body = await req.json();
      IssueValidator.validateCreate(body);
      const issue = await this.issueService.createIssue({
        ...body,
        userId,
      });

      return NextResponse.json(
        {
          success: true,
          data: issue,
        },
        { status: 201 }
      );
    } catch (error) {
      errorResponse(error);
    }
  }

  async listIssue(userId: string) {
    try {
      const issues = await this.issueService.getsUserIssue(userId);
      return NextResponse.json(
        { success: true, data: issues },
        { status: 200 }
      );
    } catch (error) {
      errorResponse(error);
    }
  }

  async updateIssue(req: INextRequest, issueId: string) {
    try {
      const body = await req.json();
      IssueValidator.validateUpdate(body);
      const issue = await this.issueService.updateIssue(body, issueId);
      return NextResponse.json({ success: true, data: issue }, { status: 200 });
    } catch (error) {
      errorResponse(error);
    }
  }
}
