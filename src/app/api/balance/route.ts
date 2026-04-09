import { NextResponse } from "next/server";
import { createSolRouterClient } from "@/lib/solrouter";

export async function GET() {
  try {
    const client = createSolRouterClient();
    const balance = await client.getBalance();

    return NextResponse.json({
      balance: balance.balance,
      balanceFormatted: balance.balanceFormatted,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to fetch balance";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
