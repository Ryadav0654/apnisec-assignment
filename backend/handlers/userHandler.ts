import { verifyAccessToken } from "../middlewares/verifyToken";
import { UserService } from "../services/userService";
import { errorResponse } from "../utils/errorResponse";
import { NextRequest, NextResponse } from "next/server";

export class UserHandler {
  constructor(private userService: UserService) {}

  async getUser(userId: string) {
    try {
      const user = await this.userService.getUser(userId);
      return NextResponse.json(
        {
          success: true,
          data: user,
        },
        {
          status: 200,
        }
      );
    } catch (error) {
      return errorResponse(error);
    }
  }

  async updateProfile(req: NextRequest) {
    try {
      const body = await req.json();
      const { userId } = verifyAccessToken(req);
      const user = await this.userService.updateUserProfile(body, userId);
      return NextResponse.json(
        {
          success: true,
          data: user,
        },
        { status: 200 }
      );
    } catch (error) {
      return errorResponse(error);
    }
  }
}
