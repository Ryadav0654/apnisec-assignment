import { NextResponse } from "next/server";
import { AppError } from "../errors/appError";

export function errorResponse(error: unknown) {
  if (error instanceof AppError) {
    return NextResponse.json(
      {
        success: false,
        error: error.message,
      },
      { status: error.statusCode }
    );
  }

  console.error("Unhandled Error:", error);

  return NextResponse.json(
    {
      success: false,
      error: "Internal Server Error",
    },
    { status: 500 }
  );
}
