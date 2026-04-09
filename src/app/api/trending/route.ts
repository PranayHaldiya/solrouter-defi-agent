import { NextResponse } from "next/server";
import { getTrendingTokens } from "@/lib/tools/trending";

export async function GET() {
  try {
    const tokens = await getTrendingTokens();
    return NextResponse.json(tokens);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to fetch trending";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
