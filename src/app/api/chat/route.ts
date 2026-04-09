import { NextRequest, NextResponse } from "next/server";
import { createSolRouterClient } from "@/lib/solrouter";
import { SYSTEM_PROMPTS } from "@/lib/prompts";
import type { AgentMode, ModelId } from "@/types";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      prompt,
      model = "gpt-oss-20b",
      mode = "chat",
      encrypted = true,
      chatId,
      useLiveSearch = false,
      reasoning,
    } = body as {
      prompt: string;
      model?: ModelId;
      mode?: AgentMode;
      encrypted?: boolean;
      chatId?: string;
      useLiveSearch?: boolean;
      reasoning?: "default" | "braid";
    };

    if (!prompt) {
      return NextResponse.json({ error: "prompt is required" }, { status: 400 });
    }

    const client = createSolRouterClient();
    const systemPrompt = SYSTEM_PROMPTS[mode] || SYSTEM_PROMPTS.chat;

    const response = await client.chat(prompt, {
      model,
      encrypted,
      systemPrompt,
      chatId,
      useLiveSearch,
      reasoning,
      braidOptions: reasoning === "braid" ? { includeTrace: true } : undefined,
    });

    return NextResponse.json({
      message: response.message,
      model: response.model,
      encrypted: response.encrypted,
      cost: response.cost,
      usage: response.usage,
      privacyAttestationId: response.privacyAttestationId,
      braidTrace: response.braidTrace,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Internal server error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
