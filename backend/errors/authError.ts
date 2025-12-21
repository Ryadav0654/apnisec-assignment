import { AppError } from "./appError";

export class AuthError extends AppError {
  constructor(message = "Unauthorized", statusCode = 401) {
    super(message, statusCode);
  }
}
