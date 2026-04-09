import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ chatId: string }> }
) {
  try {
    const { chatId } = await params;

    const messages = await prisma.message.findMany({
      where: { chatId },
      orderBy: { createdAt: "asc" },
    });

    return NextResponse.json(messages);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to fetch messages";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ chatId: string }> }
) {
  try {
    const { chatId } = await params;
    const { messages } = await req.json();

    if (!Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json({ error: "messages array is required" }, { status: 400 });
    }

    const created = await prisma.message.createMany({
      data: messages.map((msg: {
        role: string;
        content: string;
        encrypted?: boolean;
        model?: string;
        cost?: string;
        privacyAttestationId?: string;
      }) => ({
        chatId,
        role: msg.role,
        content: msg.content,
        encrypted: msg.encrypted ?? false,
        model: msg.model ?? null,
        cost: msg.cost ?? null,
        privacyAttestationId: msg.privacyAttestationId ?? null,
      })),
    });

    const firstMsg = messages[0];
    if (firstMsg?.role === "user") {
      const title = firstMsg.content.slice(0, 80);
      await prisma.chat.update({
        where: { id: chatId },
        data: { title, updatedAt: new Date() },
      });
    }

    return NextResponse.json({ count: created.count });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to save messages";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
