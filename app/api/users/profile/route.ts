export async function GET() {
  return Response.json({
    message: "I am /users/profile get route",
  });
}

export async function PUT() {
  return Response.json({
    message: "I am /users/profile put route",
  });
}
