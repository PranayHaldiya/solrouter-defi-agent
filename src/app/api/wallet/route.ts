import { NextRequest, NextResponse } from "next/server";
import { getWalletData } from "@/lib/tools/wallet";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const address = searchParams.get("address");

  if (!address) {
    return NextResponse.json({ error: "address is required" }, { status: 400 });
  }

  try {
    const data = await getWalletData(address);
    if (!data) {
      return NextResponse.json({ error: "Wallet not found" }, { status: 404 });
    }
    return NextResponse.json(data);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to fetch wallet";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
