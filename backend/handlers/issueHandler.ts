import { NextRequest, NextResponse } from "next/server";
import { IssueService } from "../services/issueService";
import { errorResponse } from "../utils/errorResponse";
import { IssueValidator } from "../validators/issueValidator";

export class IssueHandler {
  constructor(private issueService: IssueService) {}

  async create(req: NextRequest, userId: string, userEmail: string) {
    try {
      const body = await req.json();
      IssueValidator.validateCreate(body);
      const issue = await this.issueService.createIssue(
        {
          ...body,
          userId,
        },
        userEmail
      );

      return NextResponse.json(
        {
          success: true,
          data: issue,
        },
        { status: 201 }
      );
    } catch (error) {
      return errorResponse(error);
    }
  }

  async listIssue(req: NextRequest, userId: string) {
    try {
      const searchParams = req.nextUrl.searchParams;
      const type = searchParams.get("type") ?? undefined;
      const issues = await this.issueService.getsUserIssue(userId, {
        type,
      });
      return NextResponse.json(
        { success: true, data: issues },
        { status: 200 }
      );
    } catch (error) {
      return errorResponse(error);
    }
  }

  async getIssueById(issueId: string) {
    try {
      const issue = await this.issueService.getIssue(issueId);
      return NextResponse.json(
        {
          success: true,
          data: issue,
        },
        { status: 200 }
      );
    } catch (error) {
      return errorResponse(error);
    }
  }

  async deleteIssue(issueId: string) {
    try {
      const issue = await this.issueService.deleteIssue(issueId);
      return NextResponse.json(
        {
          success: true,
          data: issue,
        },
        { status: 200 }
      );
    } catch (error) {
      return errorResponse(error);
    }
  }
  async updateIssue(req: NextRequest, issueId: string) {
    try {
      const body = await req.json();
      IssueValidator.validateUpdate(body);
      const issue = await this.issueService.updateIssue(body, issueId);
      return NextResponse.json({ success: true, data: issue }, { status: 200 });
    } catch (error) {
      return errorResponse(error);
    }
  }
}
