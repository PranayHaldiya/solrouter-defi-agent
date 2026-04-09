"use client";

import { Lock, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { AgentMode, ModelId } from "@/types";
import { MODELS } from "@/types";
import type { ChatSummary } from "@/app/page";
import WalletButton from "./WalletButton";
import { MobileSidebarTrigger } from "./Sidebar";

interface HeaderProps {
  mode: AgentMode;
  model: ModelId;
  onModelChange: (model: ModelId) => void;
  encrypted: boolean;
  onEncryptedChange: (encrypted: boolean) => void;
  onModeChange: (mode: AgentMode) => void;
  balance: string | null;
  chatHistory?: ChatSummary[];
  activeChatId?: string | null;
  onSelectChat?: (chatId: string, mode: string) => void;
  onNewChat?: () => void;
}

const MODE_TITLES: Record<AgentMode, { title: string; subtitle: string }> = {
  chat: { title: "Encrypted Chat", subtitle: "Your prompts never leave encryption" },
  "token-analysis": { title: "Token Analysis", subtitle: "Research tokens without exposing your alpha" },
  "wallet-audit": { title: "Wallet Audit", subtitle: "Analyze wallets privately" },
  trending: { title: "Alpha Discovery", subtitle: "Discover trends without leaving a trace" },
  research: { title: "Research", subtitle: "Web search with end-to-end encryption" },
};

export default function Header({
  mode,
  model,
  onModelChange,
  encrypted,
  onEncryptedChange,
  onModeChange,
  balance,
  chatHistory,
  activeChatId,
  onSelectChat,
  onNewChat,
}: HeaderProps) {
  const { title, subtitle } = MODE_TITLES[mode];

  return (
    <header className="flex items-center justify-between gap-2 px-3 md:px-6 py-3 border-b border-border bg-card/50 backdrop-blur-sm">
      <div className="flex items-center gap-2 min-w-0">
        <MobileSidebarTrigger
          activeMode={mode}
          onModeChange={onModeChange}
          balance={balance}
          chatHistory={chatHistory}
          activeChatId={activeChatId}
          onSelectChat={onSelectChat}
          onNewChat={onNewChat}
        />
        <div className="min-w-0">
          <h2 className="text-sm md:text-lg font-bold text-foreground flex items-center gap-2 truncate">
            {encrypted && <Lock className="w-4 h-4 text-primary shrink-0" />}
            {title}
          </h2>
          <p className="text-xs text-muted-foreground hidden sm:block">{subtitle}</p>
        </div>
      </div>

      <div className="flex items-center gap-1.5 md:gap-3 shrink-0">
        {encrypted && (
          <Badge variant="outline" className="hidden sm:flex border-primary/30 text-primary text-[10px]">
            Encrypted
          </Badge>
        )}

        <Button
          variant={encrypted ? "default" : "outline"}
          size="sm"
          onClick={() => onEncryptedChange(!encrypted)}
          className="h-8 text-xs gap-1.5"
        >
          {encrypted ? <Lock className="w-3 h-3" /> : <Globe className="w-3 h-3" />}
          <span className="hidden sm:inline">{encrypted ? "E2E On" : "E2E Off"}</span>
        </Button>

        <Select value={model} onValueChange={(v) => onModelChange(v as ModelId)}>
          <SelectTrigger className="h-8 w-auto min-w-[120px] max-w-[200px] text-xs">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {Object.entries(MODELS).map(([id, { name, provider, free }]) => (
              <SelectItem key={id} value={id} className="text-xs">
                {name} ({provider}){free ? " ★" : ""}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <WalletButton />
      </div>
    </header>
  );
}
