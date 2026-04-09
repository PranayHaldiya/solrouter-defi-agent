"use client";

import { useState, useEffect, useCallback } from "react";
import { usePrivy } from "@privy-io/react-auth";
import { useWallets } from "@privy-io/react-auth/solana";
import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";
import ChatInterface from "@/components/chat/ChatInterface";
import TokenSearch from "@/components/defi/TokenSearch";
import WalletSearch from "@/components/defi/WalletSearch";
import TrendingPanel from "@/components/defi/TrendingPanel";
import ConnectScreen from "@/components/landing/ConnectScreen";
import type { AgentMode, ModelId } from "@/types";

export interface ChatSummary {
  id: string;
  title: string | null;
  mode: string;
  createdAt: string;
  updatedAt: string;
  _count: { messages: number };
}

export default function Home() {
  const { ready, authenticated } = usePrivy();
  const { wallets } = useWallets();

  const externalWallet = wallets.find((w) => w.standardWallet?.name !== "Privy");
  const walletAddress = externalWallet?.address || wallets[0]?.address;

  const [mode, setMode] = useState<AgentMode>("chat");
  const [model, setModel] = useState<ModelId>("gpt-oss-20b");
  const [encrypted, setEncrypted] = useState(true);
  const [balance, setBalance] = useState<string | null>(null);
  const [chatHistory, setChatHistory] = useState<ChatSummary[]>([]);
  const [activeChatId, setActiveChatId] = useState<string | null>(null);

  useEffect(() => {
    if (!authenticated) return;
    fetch("/api/balance")
      .then((r) => {
        if (!r.ok) throw new Error("Balance fetch failed");
        return r.json();
      })
      .then((d) => {
        if (d.balanceFormatted) setBalance(d.balanceFormatted);
      })
      .catch(() => {});
  }, [authenticated]);

  const loadChatHistory = useCallback(async () => {
    if (!walletAddress) return;
    try {
      const res = await fetch(`/api/chats?wallet=${walletAddress}`);
      if (!res.ok) return;
      const data = await res.json();
      setChatHistory(data);
    } catch {
      // silently fail
    }
  }, [walletAddress]);

  useEffect(() => {
    if (authenticated && walletAddress) {
      fetch("/api/user", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ walletAddress }),
      }).catch(() => {});
      loadChatHistory();
    }
  }, [authenticated, walletAddress, loadChatHistory]);

  const handleNewChat = useCallback(() => {
    setActiveChatId(null);
  }, []);

  const handleSelectChat = useCallback((chatId: string, chatMode: string) => {
    setActiveChatId(chatId);
    setMode(chatMode as AgentMode);
  }, []);

  const handleChatCreated = useCallback((chatId: string) => {
    setActiveChatId(chatId);
    loadChatHistory();
  }, [loadChatHistory]);

  const handleModeChange = useCallback((newMode: AgentMode) => {
    setMode(newMode);
    setActiveChatId(null);
  }, []);

  if (!ready) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!authenticated) {
    return <ConnectScreen />;
  }

  const renderDataPanel = () => {
    switch (mode) {
      case "token-analysis":
        return <TokenSearch />;
      case "wallet-audit":
        return <WalletSearch />;
      case "trending":
        return <TrendingPanel />;
      default:
        return null;
    }
  };

  const dataPanel = renderDataPanel();
  const showSplitView = dataPanel !== null;

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar
        activeMode={mode}
        onModeChange={handleModeChange}
        balance={balance}
        chatHistory={chatHistory}
        activeChatId={activeChatId}
        onSelectChat={handleSelectChat}
        onNewChat={handleNewChat}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <Header
          mode={mode}
          model={model}
          onModelChange={setModel}
          encrypted={encrypted}
          onEncryptedChange={setEncrypted}
          onModeChange={handleModeChange}
          balance={balance}
          chatHistory={chatHistory}
          activeChatId={activeChatId}
          onSelectChat={handleSelectChat}
          onNewChat={handleNewChat}
        />

        <main className="flex-1 flex flex-col md:flex-row overflow-hidden">
          {showSplitView && (
            <div className="w-full md:w-[380px] border-b md:border-b-0 md:border-r border-border overflow-y-auto shrink-0 max-h-[40vh] md:max-h-none md:min-h-0">
              {dataPanel}
            </div>
          )}
          <div className="flex-1 min-w-0 min-h-0 overflow-hidden flex flex-col">
            <ChatInterface
              mode={mode}
              model={model}
              encrypted={encrypted}
              walletAddress={walletAddress}
              activeChatId={activeChatId}
              onChatCreated={handleChatCreated}
            />
          </div>
        </main>
      </div>
    </div>
  );
}
