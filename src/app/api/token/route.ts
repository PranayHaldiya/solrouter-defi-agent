import { NextRequest, NextResponse } from "next/server";
import { getTokenByAddress, searchToken } from "@/lib/tools/token-price";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const address = searchParams.get("address");
  const query = searchParams.get("q");

  try {
    if (address) {
      const token = await getTokenByAddress(address);
      if (!token) {
        return NextResponse.json({ error: "Token not found" }, { status: 404 });
      }
      return NextResponse.json(token);
    }

    if (query) {
      const tokens = await searchToken(query);
      return NextResponse.json(tokens);
    }

    return NextResponse.json({ error: "Provide ?address= or ?q=" }, { status: 400 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to fetch token";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
