import { INextRequest } from "@/types/type";
import { UserService } from "../services/userService";
import { errorResponse } from "../utils/errorResponse";
import { NextResponse } from "next/server";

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

  async updateProfile(_req: INextRequest) {
    // const body = await req.json();
    // const userId = req.user?.id;
    // return await this.userService.updateUserProfile(body, userId);
  }
}
