import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { getRecommendations } from "@/lib/rag";

export async function POST(request: Request) {
  const session = await getSession();

  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = (await request.json()) as {
    query?: string;
    genre?: string;
    language?: string;
  };

  const result = await getRecommendations({
    query: body.query ?? "",
    genre: body.genre || undefined,
    language: body.language || undefined,
    userId: session.id,
  });

  return NextResponse.json(result);
}