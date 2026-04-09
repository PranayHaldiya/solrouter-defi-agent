"use client";

import { usePrivy } from "@privy-io/react-auth";
import { useWallets } from "@privy-io/react-auth/solana";
import { Wallet, LogOut, ChevronDown } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { truncateAddress } from "@/lib/format";

export default function WalletButton() {
  const { ready, authenticated, login, logout } = usePrivy();
  const { wallets } = useWallets();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  if (!ready) {
    return <div className="h-8 w-24 rounded-lg bg-secondary animate-pulse" />;
  }

  if (!authenticated) {
    return (
      <Button onClick={login} size="sm" className="h-8 gap-1.5 text-xs">
        <Wallet className="w-3.5 h-3.5" />
        <span className="hidden sm:inline">Sign In</span>
      </Button>
    );
  }

  const externalWallet = wallets.find((w) => w.standardWallet?.name !== "Privy");
  const address = externalWallet?.address || wallets[0]?.address || "";

  return (
    <div className="relative" ref={ref}>
      <Button
        variant="outline"
        size="sm"
        onClick={() => setOpen(!open)}
        className="h-8 gap-1.5 text-xs"
      >
        <div className="w-2 h-2 rounded-full bg-[var(--green)]" />
        <span className="hidden sm:inline">{truncateAddress(address)}</span>
        <ChevronDown className="w-3 h-3" />
      </Button>

      {open && (
        <div className="absolute right-0 top-full mt-1 w-48 bg-popover border border-border rounded-lg shadow-xl z-50 overflow-hidden">
          <div className="px-3 py-2 border-b border-border">
            <p className="text-[11px] text-muted-foreground">Connected Wallet</p>
            <p className="text-xs text-foreground font-mono mt-0.5">
              {truncateAddress(address)}
            </p>
          </div>
          <button
            onClick={() => {
              logout();
              setOpen(false);
            }}
            className="w-full flex items-center gap-2 px-3 py-2 text-xs text-destructive hover:bg-secondary transition-colors"
          >
            <LogOut className="w-3 h-3" />
            Disconnect
          </button>
        </div>
      )}
    </div>
  );
}
