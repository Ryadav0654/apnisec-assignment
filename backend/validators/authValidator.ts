import { ValidationError } from "../errors/validationError";

export class AuthValidator {
  static validateRegister(data: {
    email: string;
    password: string;
    name: string;
  }) {
    if (!data.email) {
      throw new ValidationError("Email is required");
    }

    if (!/^\S+@\S+\.\S+$/.test(data.email)) {
      throw new ValidationError("Invalid email format");
    }

    if (!data.password) {
      throw new ValidationError("Password is required");
    }

    if (data.password.length < 8) {
      throw new ValidationError("Password must be at least 8 characters");
    }
  }

  static validateLogin(data: { email: string; password: string }) {
    if (!data.email || !data.password) {
      throw new ValidationError("Email and password are required");
    }
  }
}
