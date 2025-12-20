import { NextRequest } from "next/server";
import prisma from "@/lib/prisma";

import { IssueHandler } from "@/backend/handlers/issueHandler";
import { IssueRepository } from "@/backend/repositories/issueRepository";
import { IssueService } from "@/backend/services/issueService";
import { INextRequest } from "@/types/type";

const issueRepo = new IssueRepository(prisma);
const issueService = new IssueService(issueRepo);
const issueHandler = new IssueHandler(issueService);

export async function GET(req: INextRequest) {
  const userId = req.user?.id;
  if (!userId) {
    throw new Error("Unauthorized!");
  }
  return issueHandler.listIssue(userId);
}

export async function POST(req: INextRequest) {
  const userId = req.user?.id;
  if (!userId) {
    throw new Error("Unauthorized!");
  }
  return issueHandler.create(req, userId);
}
