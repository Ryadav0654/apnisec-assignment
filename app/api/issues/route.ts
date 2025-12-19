export async function GET() {
  return Response.json({
    message: "I am /issues get route",
  });
}

export async function POST() {
  return Response.json({
    message: "I am /issues post route",
  });
}
