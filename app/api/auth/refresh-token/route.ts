// import { cookies } from 'next/headers';
// import { NextRequest, NextResponse } from "next/server";

// export async function POST(req: NextRequest) {
//     const cookies = Cookie.parse(cookieHeader);

//   if (!refreshToken) {
//     return NextResponse.json(
//       { success: false, error: "No refresh token" },
//       { status: 401 }
//     );
//   }

//   // 1. Verify refresh token (JWT verify)
//   // 2. Match with DB
//   // 3. Generate new access token

//   return NextResponse.json({
//     accessToken: "NEW_ACCESS_TOKEN",
//   });
// }
