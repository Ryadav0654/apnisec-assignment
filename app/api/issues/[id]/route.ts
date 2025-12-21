import { verifyAccessToken } from "@/backend/middlewares/verifyToken";
import { errorResponse } from "@/backend/utils/errorResponse";
import type { NextRequest } from "next/server";

import { IssueHandler } from "@/backend/handlers/issueHandler";
import { IssueRepository } from "@/backend/repositories/issueRepository";
import { IssueService } from "@/backend/services/issueService";
import { EmailService } from "@/backend/services/emailService";
import prisma from "@/lib/prisma";

const issueRepo = new IssueRepository(prisma);
const emailService = new EmailService();
const issueService = new IssueService(issueRepo, emailService);
const issueHandler = new IssueHandler(issueService);

export async function GET(
  req: NextRequest,
  ctx: RouteContext<"/api/issues/[id]">
) {
  try {
    const { id } = await ctx.params;

    verifyAccessToken(req);
    return await issueHandler.getIssueById(id);
  } catch (error) {
    return errorResponse(error);
  }
}

export async function PUT(
  req: NextRequest,
  ctx: RouteContext<"/api/issues/[id]">
) {
  try {
    const { id } = await ctx.params;
    verifyAccessToken(req);
    return await issueHandler.updateIssue(req, id);
  } catch (error) {
    return errorResponse(error);
  }
}

export async function DELETE(
  req: NextRequest,
  ctx: RouteContext<"/api/issues/[id]">
) {
  try {
    const { id } = await ctx.params;
    verifyAccessToken(req);
    return await issueHandler.deleteIssue(id);
  } catch (error) {
    return errorResponse(error);
  }
}
