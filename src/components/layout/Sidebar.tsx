"use client";

import {
  MessageSquareText,
  Search,
  Wallet,
  TrendingUp,
  FlaskConical,
  Shield,
  Menu,
  Plus,
  MessageCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import type { AgentMode } from "@/types";
import type { ChatSummary } from "@/app/page";

interface SidebarProps {
  activeMode: AgentMode;
  onModeChange: (mode: AgentMode) => void;
  balance: string | null;
  chatHistory?: ChatSummary[];
  activeChatId?: string | null;
  onSelectChat?: (chatId: string, mode: string) => void;
  onNewChat?: () => void;
}

const NAV_ITEMS: { mode: AgentMode; icon: typeof MessageSquareText; label: string; description: string }[] = [
  { mode: "chat", icon: MessageSquareText, label: "Chat", description: "Encrypted AI chat" },
  { mode: "token-analysis", icon: Search, label: "Token Analysis", description: "Private token research" },
  { mode: "wallet-audit", icon: Wallet, label: "Wallet Audit", description: "Encrypted wallet intel" },
  { mode: "trending", icon: TrendingUp, label: "Trending", description: "Private alpha discovery" },
  { mode: "research", icon: FlaskConical, label: "Research", description: "Encrypted web search" },
];

function SidebarContent({
  activeMode,
  onModeChange,
  balance,
  chatHistory = [],
  activeChatId,
  onSelectChat,
  onNewChat,
  onItemClick,
}: SidebarProps & { onItemClick?: () => void }) {
  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center gap-3 p-4">
        <div className="w-8 h-8 rounded-lg bg-linear-to-br from-primary to-(--blue) flex items-center justify-center shrink-0">
          <Shield className="w-4 h-4 text-white" />
        </div>
        <div className="min-w-0 flex-1">
          <h1 className="text-sm font-bold text-foreground truncate">SolRouter Agent</h1>
          <p className="text-[11px] text-primary">End-to-End Encrypted</p>
        </div>
      </div>

      <div className="px-2 pb-2">
        <Button
          variant="outline"
          size="sm"
          className="w-full justify-start gap-2 text-xs"
          onClick={() => {
            onNewChat?.();
            onItemClick?.();
          }}
        >
          <Plus className="w-3.5 h-3.5" />
          New Chat
        </Button>
      </div>

      <Separator />

      <nav className="py-2 px-2 space-y-1">
        {NAV_ITEMS.map(({ mode, icon: Icon, label, description }) => (
          <button
            key={mode}
            onClick={() => {
              onModeChange(mode);
              onItemClick?.();
            }}
            className={cn(
              "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-all border",
              activeMode === mode && !activeChatId
                ? "bg-primary/15 text-primary border-primary/30"
                : "text-muted-foreground hover:bg-secondary hover:text-foreground border-transparent"
            )}
          >
            <Icon className="w-4 h-4 shrink-0" />
            <div className="min-w-0">
              <p className="text-sm font-medium truncate">{label}</p>
              <p className="text-[11px] text-muted-foreground truncate">{description}</p>
            </div>
          </button>
        ))}
      </nav>

      {chatHistory.length > 0 && (
        <>
          <Separator />
          <div className="flex-1 min-h-0 overflow-y-auto py-2 px-2">
            <p className="text-[11px] text-muted-foreground uppercase tracking-wider px-3 mb-2">
              Recent Chats
            </p>
            <div className="space-y-0.5">
              {chatHistory.slice(0, 20).map((chat) => (
                <button
                  key={chat.id}
                  onClick={() => {
                    onSelectChat?.(chat.id, chat.mode);
                    onItemClick?.();
                  }}
                  className={cn(
                    "w-full flex items-center gap-2 px-3 py-2 rounded-lg text-left transition-all",
                    activeChatId === chat.id
                      ? "bg-primary/15 text-primary"
                      : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                  )}
                >
                  <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                  <span className="text-xs truncate">
                    {chat.title || "Untitled chat"}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </>
      )}

      {balance !== null && (
        <div className="p-3 mx-2 mb-2 rounded-lg bg-secondary border border-border mt-auto">
          <p className="text-[11px] text-muted-foreground uppercase tracking-wider">Balance</p>
          <p className="text-sm font-bold text-[var(--green)]">{balance}</p>
        </div>
      )}
    </div>
  );
}

export function MobileSidebarTrigger(props: SidebarProps) {
  return (
    <Sheet>
      <SheetTrigger
        render={<Button variant="ghost" size="icon" className="md:hidden" />}
      >
        <Menu className="w-5 h-5" />
      </SheetTrigger>
      <SheetContent side="left" className="w-72 p-0 bg-card border-border">
        <SheetTitle className="sr-only">Navigation</SheetTitle>
        <SidebarContent {...props} />
      </SheetContent>
    </Sheet>
  );
}

export default function Sidebar(props: SidebarProps) {
  return (
    <aside className="hidden md:flex flex-col w-64 border-r border-border bg-card shrink-0">
      <SidebarContent {...props} />
    </aside>
  );
}
