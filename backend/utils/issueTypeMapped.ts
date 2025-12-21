import { ValidationError } from "./../errors/validationError";
import { IssueType } from "@/generated/prisma/enums";

const ISSUE_TYPE_MAP: Record<string, IssueType> = {
  "cloud-security": IssueType.CLOUD_SECURITY,
  "redteam-assessment": IssueType.REDTEAM_ASSESSMENT,
  vapt: IssueType.VAPT,
};

export function mapIssueType(type?: string): IssueType | undefined {
  if (!type) return undefined;

  const mapped = ISSUE_TYPE_MAP[type.toLowerCase()];

  if (!mapped) {
    throw new ValidationError("Invalid issue type filter");
  }

  return mapped;
}
