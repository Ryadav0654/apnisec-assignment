import { NextRequest, NextResponse } from "next/server";
import { AuthService } from "../services/authService";
import { AuthValidator } from "../validators/authValidator";
import { errorResponse } from "../utils/errorResponse";

export class AuthHandler {
  constructor(private authService: AuthService) {}

  async register(req: NextRequest) {
    try {
      const body = await req.json();

      AuthValidator.validateRegister(body);

      const message = await this.authService.register({ ...body });
      return NextResponse.json(
        {
          success: true,
          data: message,
        },
        {
          status: 201,
        }
      );
    } catch (error) {
      return errorResponse(error);
    }
  }

  async login(req: NextRequest) {
    try {
      const body = await req.json();
      AuthValidator.validateLogin(body);
      const { refreshToken, token } = await this.authService.login({ ...body });

      const response = NextResponse.json(
        {
          success: true,
          data: "User login Successfully!",
        },
        {
          status: 200,
        }
      );

      response.cookies.set("token", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        path: "/",
        maxAge: 60 * 60 * 24,
      });
      response.cookies.set("refreshToken", refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        path: "/",
        maxAge: 60 * 60 * 24 * 7,
      });
      return response;
    } catch (error) {
      return errorResponse(error);
    }
  }

  async logout(userId: string) {
    try {
      const message = await this.authService.logout(userId);
      const response = NextResponse.json(
        { success: true, data: message },
        { status: 200 }
      );
      response.cookies.delete({
        name: "token",
        path: "/",
      });
      response.cookies.delete({
        name: "refreshToken",
        path: "/",
      });

      return response;
    } catch (error) {
      return errorResponse(error);
    }
  }

  async refreshToken(req: NextRequest) {
    try {
      const refreshToken = req.cookies.get("refreshToken")?.value;
      const accessToken = await this.authService.refreshToken(refreshToken);
      const response = NextResponse.json(
        { success: true, message: "Token generated" },
        { status: 200 }
      );

      response.cookies.set("token", accessToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 60 * 24,
      });

      return response;
    } catch (error) {
      return errorResponse(error);
    }
  }
}
