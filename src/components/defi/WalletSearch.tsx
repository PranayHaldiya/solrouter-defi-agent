"use client";

import { useState } from "react";
import { Search, Loader2, Wallet, Coins, AlertCircle } from "lucide-react";
import type { WalletData } from "@/types";

export default function WalletSearch() {
  const [address, setAddress] = useState("");
  const [wallet, setWallet] = useState<WalletData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const search = async () => {
    if (!address.trim()) return;
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`/api/wallet?address=${encodeURIComponent(address.trim())}`);
      if (!res.ok) throw new Error("Request failed");
      const data = await res.json();
      if (data.error) {
        setError(data.error);
        setWallet(null);
      } else {
        setWallet(data);
      }
    } catch {
      setError("Failed to fetch wallet data");
      setWallet(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 space-y-4">
      <div className="relative">
        <input
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && search()}
          placeholder="Paste a Solana wallet address..."
          className="w-full bg-[var(--bg-tertiary)] border border-[var(--border)] rounded-xl px-4 py-3 pl-10 text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)] font-mono transition-colors"
        />
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-muted)]" />
        <button
          onClick={search}
          disabled={loading || !address.trim()}
          className="absolute right-2 top-1/2 -translate-y-1/2 px-3 py-1.5 text-xs font-medium bg-[var(--accent)] text-white rounded-lg disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[var(--accent-dim)] transition-colors"
        >
          {loading ? <Loader2 className="w-3 h-3 animate-spin" /> : "Audit"}
        </button>
      </div>

      {error && (
        <div className="flex items-center gap-2 text-xs text-[var(--red)] bg-[var(--red)]/10 border border-[var(--red)]/20 rounded-lg px-3 py-2">
          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
          {error}
        </div>
      )}

      {loading && !wallet && (
        <div className="space-y-3 animate-fade-in">
          <div className="p-4 rounded-xl border border-[var(--border-subtle)]">
            <div className="flex items-center gap-2 mb-3">
              <div className="skeleton w-4 h-4 rounded" />
              <div className="skeleton h-3 w-48" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="skeleton h-16 rounded-lg" />
              <div className="skeleton h-16 rounded-lg" />
            </div>
          </div>
        </div>
      )}

      {wallet && (
        <div className="space-y-3 animate-slide-up">
          <div className="p-4 rounded-xl bg-[var(--bg-card)] border border-[var(--border-subtle)]">
            <div className="flex items-center gap-2 mb-3">
              <Wallet className="w-4 h-4 text-[var(--accent-light)]" />
              <p className="text-xs font-mono text-[var(--text-muted)] truncate">{wallet.address}</p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 rounded-lg bg-[var(--bg-primary)]/60">
                <p className="text-[11px] text-[var(--text-muted)] mb-1">SOL Balance</p>
                <p className="text-lg font-bold text-[var(--text-primary)] tabular-nums">
                  {wallet.solBalance.toFixed(4)} SOL
                </p>
              </div>
              <div className="p-3 rounded-lg bg-[var(--bg-primary)]/60">
                <p className="text-[11px] text-[var(--text-muted)] mb-1">Token Accounts</p>
                <p className="text-lg font-bold text-[var(--text-primary)] tabular-nums">{wallet.tokens.length}</p>
              </div>
            </div>
          </div>

          {wallet.tokens.length > 0 && (
            <div className="p-4 rounded-xl bg-[var(--bg-card)] border border-[var(--border-subtle)]">
              <div className="flex items-center gap-2 mb-3">
                <Coins className="w-4 h-4 text-[var(--yellow)]" />
                <h4 className="text-sm font-bold text-[var(--text-primary)]">Token Holdings</h4>
              </div>
              <div className="space-y-1 max-h-64 overflow-y-auto">
                {wallet.tokens.slice(0, 20).map((token) => (
                  <div
                    key={token.mint}
                    className="flex items-center justify-between py-2 px-2.5 rounded-lg hover:bg-[var(--bg-primary)]/60 transition-colors"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-mono text-[var(--text-secondary)] truncate">{token.mint}</p>
                    </div>
                    <p className="text-sm font-medium text-[var(--text-primary)] shrink-0 ml-3 tabular-nums">
                      {token.amount.toLocaleString(undefined, { maximumFractionDigits: 4 })}
                    </p>
                  </div>
                ))}
                {wallet.tokens.length > 20 && (
                  <p className="text-xs text-[var(--text-muted)] text-center py-2">
                    +{wallet.tokens.length - 20} more tokens
                  </p>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
