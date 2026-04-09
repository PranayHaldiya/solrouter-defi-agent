"use client";

import { ShieldCheck, Bot, User, Clock, Coins, Zap } from "lucide-react";
import { Streamdown } from "streamdown";
import { code } from "@streamdown/code";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { Message } from "@/types";

interface MessageBubbleProps {
  message: Message;
}

export default function MessageBubble({ message }: MessageBubbleProps) {
  const isUser = message.role === "user";

  return (
    <div className={cn("flex gap-3 animate-fade-in", isUser && "flex-row-reverse")}>
      <div
        className={cn(
          "w-8 h-8 rounded-lg flex items-center justify-center shrink-0",
          isUser
            ? "bg-[var(--blue)]/20 text-[var(--blue)]"
            : "bg-primary/20 text-primary"
        )}
      >
        {isUser ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
      </div>

      <div className={cn("flex-1 max-w-[90%] md:max-w-[85%]", isUser && "flex flex-col items-end")}>
        <div
          className={cn(
            "rounded-xl px-4 py-3",
            isUser
              ? "bg-[var(--blue)]/10 border border-[var(--blue)]/20"
              : "bg-secondary border border-border"
          )}
        >
          {isUser ? (
            <p className="text-sm text-foreground">{message.content}</p>
          ) : (
            <div className="streamdown-content text-sm text-foreground leading-relaxed [&>*:first-child]:mt-0 [&>*:last-child]:mb-0">
              <Streamdown mode="static" plugins={{ code }}>
                {message.content}
              </Streamdown>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2 mt-1.5 px-1">
          {message.encrypted && (
            <Badge variant="outline" className="h-5 text-[10px] border-primary/30 text-primary gap-1">
              <ShieldCheck className="w-3 h-3" />
              E2E
            </Badge>
          )}
          {message.model && (
            <span className="text-[11px] text-muted-foreground">{message.model}</span>
          )}
          {message.cost !== undefined && message.cost > 0 && (
            <span className="flex items-center gap-0.5 text-[11px] text-muted-foreground">
              <Coins className="w-3 h-3" />
              ${message.cost.toFixed(6)}
            </span>
          )}
          {message.usage && (
            <span className="flex items-center gap-0.5 text-[11px] text-muted-foreground">
              <Clock className="w-3 h-3" />
              {message.usage.totalTokens} tok
            </span>
          )}
          {message.privacyAttestationId && (
            <span className="text-[11px] text-primary/60 font-mono" title={message.privacyAttestationId}>
              attest:{message.privacyAttestationId.slice(0, 6)}
            </span>
          )}
        </div>

        {message.braidTrace && (
          <div className="mt-2 p-2.5 rounded-lg bg-background border border-border">
            <p className="text-[11px] text-primary font-medium mb-1.5">
              BRAID Trace: {message.braidTrace.intent}
            </p>
            <div className="flex flex-wrap gap-1">
              {message.braidTrace.nodes.map((node) => (
                <Badge
                  key={node.nodeId}
                  variant="outline"
                  className={cn(
                    "text-[10px]",
                    node.status === "completed"
                      ? "border-[var(--green)]/30 text-[var(--green)]"
                      : "border-[var(--yellow)]/30 text-[var(--yellow)]"
                  )}
                >
                  {node.label}
                </Badge>
              ))}
            </div>
            <p className="mt-1.5 text-[11px] text-muted-foreground">
              {message.braidTrace.totalDurationMs}ms · {message.braidTrace.totalTokens} tokens
            </p>
          </div>
        )}

        {message.toolCalls && message.toolCalls.length > 0 && (
          <div className="mt-2 space-y-1">
            {message.toolCalls.map((tc, i) => (
              <div
                key={`${tc.tool}-${i}`}
                className="flex items-center gap-2 px-2.5 py-1.5 rounded-md bg-background border border-border text-[11px] text-muted-foreground"
              >
                <Zap className="w-3 h-3 text-[var(--yellow)] shrink-0" />
                <span className="font-mono font-medium">{tc.tool}</span>
                <span className="text-muted-foreground/60 truncate">
                  {JSON.stringify(tc.args).slice(0, 60)}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
