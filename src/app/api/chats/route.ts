import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
  try {
    const walletAddress = req.nextUrl.searchParams.get("wallet");
    if (!walletAddress) {
      return NextResponse.json({ error: "wallet param is required" }, { status: 400 });
    }

    const user = await prisma.user.findUnique({
      where: { walletAddress },
    });

    if (!user) {
      return NextResponse.json([]);
    }

    const chats = await prisma.chat.findMany({
      where: { userId: user.id },
      orderBy: { updatedAt: "desc" },
      select: {
        id: true,
        title: true,
        mode: true,
        createdAt: true,
        updatedAt: true,
        _count: { select: { messages: true } },
      },
    });

    return NextResponse.json(chats);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to fetch chats";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const { walletAddress, mode, title } = await req.json();
    if (!walletAddress || !mode) {
      return NextResponse.json({ error: "walletAddress and mode are required" }, { status: 400 });
    }

    const user = await prisma.user.upsert({
      where: { walletAddress },
      update: {},
      create: { walletAddress },
    });

    const chat = await prisma.chat.create({
      data: {
        userId: user.id,
        mode,
        title: title || null,
      },
    });

    return NextResponse.json(chat);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to create chat";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
