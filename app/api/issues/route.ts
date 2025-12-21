import { NextRequest } from "next/server";
import prisma from "@/lib/prisma";

import { IssueHandler } from "@/backend/handlers/issueHandler";
import { IssueRepository } from "@/backend/repositories/issueRepository";
import { IssueService } from "@/backend/services/issueService";
import { EmailService } from "@/backend/services/emailService";
import { errorResponse } from "@/backend/utils/errorResponse";
import { verifyAccessToken } from "@/backend/middlewares/verifyToken";

const issueRepo = new IssueRepository(prisma);
const emailService = new EmailService();
const issueService = new IssueService(issueRepo, emailService);
const issueHandler = new IssueHandler(issueService);

export async function GET(req: NextRequest) {
  try {
    const { userId } = verifyAccessToken(req);
    return issueHandler.listIssue(req, userId);
  } catch (error) {
    return errorResponse(error);
  }
}

export async function POST(req: NextRequest) {
  try {
    const { userId, email } = verifyAccessToken(req);
    return issueHandler.create(req, userId, email);
  } catch (error) {
    return errorResponse(error);
  }
}
