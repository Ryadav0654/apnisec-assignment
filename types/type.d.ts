import { NextRequest } from "next/server";

export interface INextRequest extends NextRequest {
  user?: {
    id: string;
  };
}
