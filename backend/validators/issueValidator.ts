import { ValidationError } from "@/backend/errors/validationError";

const ISSUE_TYPES = ["CLOUD_SECURITY", "REDTEAM_ASSESSMENT", "VAPT"];

export class IssueValidator {
  static validateCreate(data: {
    title: string;
    description: string;
    type: string;
  }) {
    if (!data.title) {
      throw new ValidationError("Title is required");
    }

    if (!data.description) {
      throw new ValidationError("Description is required");
    }

    if (!data.type || !ISSUE_TYPES.includes(data.type)) {
      throw new ValidationError("Invalid issue type");
    }
  }

  static validateUpdate(data: { status?: string; priority?: string }) {
    if (
      data.status &&
      !["OPEN", "IN_PROGRESS", "RESOLVED"].includes(data.status)
    ) {
      throw new ValidationError("Invalid status value");
    }
  }
}
