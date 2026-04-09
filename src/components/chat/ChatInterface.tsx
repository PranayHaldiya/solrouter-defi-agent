"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { Send, Loader2, Sparkles, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import MessageBubble from "./MessageBubble";
import type { Message, AgentMode, ModelId } from "@/types";

interface ChatInterfaceProps {
  mode: AgentMode;
  model: ModelId;
  encrypted: boolean;
  walletAddress?: string;
  activeChatId?: string | null;
  onChatCreated?: (chatId: string) => void;
}

const MODE_PLACEHOLDERS: Record<AgentMode, string> = {
  chat: "Ask anything... your prompt is encrypted end-to-end",
  "token-analysis": "Enter a token address or name to analyze privately...",
  "wallet-audit": "Enter a wallet address to audit privately...",
  trending: "Ask about trending tokens, whale movements, or market signals...",
  research: "Research any topic with encrypted live web search...",
};

const QUICK_PROMPTS: Record<AgentMode, string[]> = {
  chat: [
    "Explain how Arcium MPC encryption works",
    "What is the best DeFi yield strategy on Solana?",
    "Compare proof-of-stake vs delegated proof-of-stake",
  ],
  "token-analysis": [
    "Analyze JUP token — is it a good entry point?",
    "What's the risk profile of SOL right now?",
    "Compare BONK vs WIF — which meme coin is safer?",
  ],
  "wallet-audit": [
    "Audit this whale wallet: vines1vzrYbzLMRdu58ou5XTby4qAqVRLmqo36NKPTg",
    "What's the risk of concentrating 80% in SOL?",
  ],
  trending: [
    "What tokens are trending on Solana right now?",
    "Any new launches with real liquidity?",
    "Which trending tokens have suspicious volume patterns?",
  ],
  research: [
    "What's the latest on Solana Firedancer?",
    "Research Arcium's MPC technology and competitors",
    "How does SolRouter's TEE encryption compare to other privacy solutions?",
  ],
};

export default function ChatInterface({
  mode,
  model,
  encrypted,
  walletAddress,
  activeChatId,
  onChatCreated,
}: ChatInterfaceProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [dbChatId, setDbChatId] = useState<string | null>(activeChatId ?? null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const selfCreatedChatRef = useRef<string | null>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    if (activeChatId) {
      setDbChatId(activeChatId);
      if (selfCreatedChatRef.current === activeChatId) {
        selfCreatedChatRef.current = null;
        return;
      }
      loadMessages(activeChatId);
    } else {
      setDbChatId(null);
      setMessages([]);
    }
  }, [activeChatId]);

  useEffect(() => {
    if (!activeChatId) {
      setMessages([]);
      setDbChatId(null);
    }
  }, [mode]);

  const loadMessages = async (chatId: string) => {
    try {
      const res = await fetch(`/api/chats/${chatId}/messages`);
      if (!res.ok) return;
      const data = await res.json();
      const loaded: Message[] = data.map((m: {
        id: string;
        role: string;
        content: string;
        encrypted: boolean;
        model?: string;
        cost?: string;
        privacyAttestationId?: string;
        createdAt: string;
      }) => ({
        id: m.id,
        role: m.role as "user" | "assistant",
        content: m.content,
        encrypted: m.encrypted,
        model: m.model,
        cost: m.cost,
        privacyAttestationId: m.privacyAttestationId,
        timestamp: new Date(m.createdAt).getTime(),
      }));
      setMessages(loaded);
    } catch {
      // silently fail — messages just won't load from DB
    }
  };

  const ensureChat = useCallback(async (): Promise<string | null> => {
    if (dbChatId) return dbChatId;
    if (!walletAddress) return null;

    try {
      const res = await fetch("/api/chats", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ walletAddress, mode }),
      });
      if (!res.ok) return null;
      const chat = await res.json();
      selfCreatedChatRef.current = chat.id;
      setDbChatId(chat.id);
      onChatCreated?.(chat.id);
      return chat.id;
    } catch {
      return null;
    }
  }, [dbChatId, walletAddress, mode, onChatCreated]);

  const persistMessages = async (
    chatId: string,
    msgs: { role: string; content: string; encrypted?: boolean; model?: string; cost?: string; privacyAttestationId?: string }[]
  ) => {
    try {
      await fetch(`/api/chats/${chatId}/messages`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: msgs }),
      });
    } catch {
      // non-critical — chat still works without persistence
    }
  };

  const sendMessage = async (content: string) => {
    if (!content.trim() || loading) return;

    const userMsg: Message = {
      id: `msg-${Date.now()}`,
      role: "user",
      content: content.trim(),
      encrypted,
      timestamp: Date.now(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    const chatId = await ensureChat();

    try {
      const useLiveSearch = mode === "research";

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: content.trim(),
          model,
          mode,
          encrypted,
          chatId: chatId || "chat-session",
          useLiveSearch,
        }),
      });

      if (!res.ok) {
        const errBody = await res.json().catch(() => null);
        const errMsg = errBody?.error || `Request failed (${res.status})`;
        if (res.status === 402 || res.status === 403) {
          throw new Error(`${errMsg} — this model may require credits. Try GPT-OSS 20B (free).`);
        }
        throw new Error(errMsg);
      }

      const data = await res.json();
      if (data.error) throw new Error(data.error);

      const assistantMsg: Message = {
        id: `msg-${Date.now()}-a`,
        role: "assistant",
        content: data.message,
        encrypted: data.encrypted,
        model: data.model,
        cost: data.cost,
        usage: data.usage,
        privacyAttestationId: data.privacyAttestationId,
        braidTrace: data.braidTrace,
        timestamp: Date.now(),
      };
      setMessages((prev) => [...prev, assistantMsg]);

      if (chatId) {
        persistMessages(chatId, [
          { role: "user", content: content.trim(), encrypted },
          {
            role: "assistant",
            content: data.message,
            encrypted: data.encrypted,
            model: data.model,
            cost: data.cost?.toString(),
            privacyAttestationId: data.privacyAttestationId,
          },
        ]);
      }
    } catch (error) {
      const errorMsg: Message = {
        id: `msg-${Date.now()}-err`,
        role: "assistant",
        content: `Error: ${error instanceof Error ? error.message : "Something went wrong. Please try again."}`,
        encrypted: false,
        timestamp: Date.now(),
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  };

  const quickPrompts = QUICK_PROMPTS[mode] || [];

  return (
    <div className="flex flex-col h-full min-h-0">
      <div className="flex-1 min-h-0 overflow-y-auto px-3 md:px-6 py-4">
        <div className="space-y-4">
          {messages.length === 0 && (
            <div className="flex flex-col items-center justify-center min-h-[50vh] text-center">
              <div className="w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-linear-to-br from-primary to-(--blue) flex items-center justify-center mb-4">
                <Sparkles className="w-7 h-7 md:w-8 md:h-8 text-white" />
              </div>
              <h3 className="text-lg md:text-xl font-bold text-foreground mb-2">
                {encrypted ? "Your queries are encrypted" : "Plaintext mode"}
              </h3>
              <p className="text-sm text-muted-foreground max-w-md mb-6 px-4">
                {encrypted
                  ? "Prompts are encrypted client-side with Arcium RescueCipher before leaving your device."
                  : "Encryption is disabled. Enable E2E encryption for private inference."}
              </p>
              <div className="flex flex-wrap gap-2 justify-center max-w-lg px-4">
                {quickPrompts.map((prompt, i) => (
                  <button
                    key={i}
                    onClick={() => sendMessage(prompt)}
                    className="flex items-center gap-1.5 px-3 py-2 text-xs text-muted-foreground bg-secondary border border-border rounded-lg hover:border-primary/40 hover:text-foreground transition-all"
                  >
                    <Search className="w-3 h-3 shrink-0" />
                    <span className="text-left">{prompt}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {messages.map((msg) => (
            <MessageBubble key={msg.id} message={msg} />
          ))}

          {loading && (
            <div className="flex gap-3 animate-fade-in">
              <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
                <Loader2 className="w-4 h-4 text-primary animate-spin" />
              </div>
              <div className="bg-secondary border border-border rounded-xl px-4 py-3">
                <p className="text-sm text-muted-foreground">
                  {encrypted ? "Decrypting response..." : "Thinking..."}
                </p>
              </div>
            </div>
          )}

          <div ref={bottomRef} />
        </div>
      </div>

      <div className="border-t border-border p-3 md:p-4 bg-card/50 backdrop-blur-sm">
        <div className="relative max-w-4xl mx-auto">
          <Textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={MODE_PLACEHOLDERS[mode]}
            rows={1}
            className="min-h-[44px] max-h-32 pr-12 resize-none text-sm"
            disabled={loading}
          />
          <Button
            onClick={() => sendMessage(input)}
            disabled={!input.trim() || loading}
            size="icon"
            className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8"
          >
            {loading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Send className="w-4 h-4" />
            )}
          </Button>
        </div>
        <p className="text-center text-[11px] text-muted-foreground mt-2">
          {encrypted
            ? "Encrypted with Arcium RescueCipher · X25519 key exchange · AWS Nitro TEE"
            : "Plaintext mode — your prompts are not encrypted"}
        </p>
      </div>
    </div>
  );
}
