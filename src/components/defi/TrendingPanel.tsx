"use client";

import { useState, useEffect } from "react";
import { TrendingUp, TrendingDown, Loader2, RefreshCw, Flame } from "lucide-react";
import { formatUsd, formatPrice } from "@/lib/format";
import type { TrendingToken } from "@/types";

export default function TrendingPanel() {
  const [tokens, setTokens] = useState<TrendingToken[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchTrending = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/trending");
      if (!res.ok) throw new Error("Fetch failed");
      const data = await res.json();
      setTokens(Array.isArray(data) ? data : []);
    } catch {
      setTokens([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTrending();
  }, []);

  return (
    <div className="p-4">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Flame className="w-4 h-4 text-[var(--yellow)]" />
          <h3 className="text-sm font-bold text-[var(--text-primary)]">Trending on Solana</h3>
        </div>
        <button
          onClick={fetchTrending}
          disabled={loading}
          className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)] bg-[var(--bg-tertiary)] border border-[var(--border)] rounded-lg transition-colors disabled:opacity-50"
        >
          <RefreshCw className={`w-3 h-3 ${loading ? "animate-spin" : ""}`} />
          Refresh
        </button>
      </div>

      {loading && tokens.length === 0 ? (
        <div className="space-y-2">
          {Array.from({ length: 6 }).map((_, n) => (
            <div key={n} className="flex items-center gap-3 p-3 rounded-xl border border-[var(--border-subtle)]">
              <div className="skeleton w-5 h-4 rounded" />
              <div className="skeleton w-7 h-7 rounded-full" />
              <div className="flex-1 space-y-1.5">
                <div className="skeleton h-3.5 w-20" />
                <div className="skeleton h-3 w-10" />
              </div>
              <div className="space-y-1.5 text-right">
                <div className="skeleton h-3.5 w-14 ml-auto" />
                <div className="skeleton h-3 w-10 ml-auto" />
              </div>
            </div>
          ))}
        </div>
      ) : tokens.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-sm text-[var(--text-muted)]">No trending data available</p>
          <button onClick={fetchTrending} className="mt-2 text-xs text-[var(--accent-light)] hover:underline">
            Try again
          </button>
        </div>
      ) : (
        <div className="space-y-1.5">
          {tokens.map((token, idx) => (
            <div
              key={token.address}
              className="flex items-center gap-3 p-3 rounded-xl bg-[var(--bg-card)] border border-[var(--border-subtle)] card-interactive animate-fade-in"
              style={{ animationDelay: `${idx * 30}ms` }}
            >
              <span className="text-xs font-bold text-[var(--text-muted)] w-5 text-center tabular-nums">
                {idx + 1}
              </span>
              {token.imageUrl ? (
                <img src={token.imageUrl} alt={token.symbol} className="w-7 h-7 rounded-full ring-1 ring-[var(--border)]" />
              ) : (
                <div className="w-7 h-7 rounded-full bg-[var(--accent)]/15 flex items-center justify-center text-[11px] font-bold text-[var(--accent-light)]">
                  {token.symbol.slice(0, 2)}
                </div>
              )}
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-[var(--text-primary)] truncate">{token.name}</p>
                <p className="text-xs text-[var(--text-muted)]">{token.symbol}</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-[var(--text-primary)] tabular-nums">
                  ${formatPrice(token.price)}
                </p>
                <p className={`text-xs flex items-center gap-0.5 justify-end tabular-nums ${token.priceChange24h >= 0 ? "text-[var(--green)]" : "text-[var(--red)]"}`}>
                  {token.priceChange24h >= 0 ? <TrendingUp className="w-2.5 h-2.5" /> : <TrendingDown className="w-2.5 h-2.5" />}
                  {token.priceChange24h >= 0 ? "+" : ""}{token.priceChange24h.toFixed(1)}%
                </p>
              </div>
              <div className="text-right min-w-[60px]">
                <p className="text-[11px] text-[var(--text-muted)]">Vol 24h</p>
                <p className="text-xs text-[var(--text-secondary)] tabular-nums">
                  {formatUsd(token.volume24h)}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
