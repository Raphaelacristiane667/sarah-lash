import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    status: "ok",
    stage: 1,
    message: "Foundation UI — mock mode",
  });
}
