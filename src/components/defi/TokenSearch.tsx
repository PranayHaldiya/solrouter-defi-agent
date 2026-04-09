"use client";

import { useState } from "react";
import { Search, Loader2, TrendingUp, TrendingDown, Droplets, BarChart3, AlertCircle } from "lucide-react";
import { formatUsd, formatPrice } from "@/lib/format";
import type { TokenData } from "@/types";

export default function TokenSearch() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<TokenData[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const search = async () => {
    if (!query.trim()) return;
    setLoading(true);
    setError("");
    try {
      const isAddress = query.length > 30;
      const url = isAddress
        ? `/api/token?address=${encodeURIComponent(query)}`
        : `/api/token?q=${encodeURIComponent(query)}`;
      const res = await fetch(url);
      if (!res.ok) throw new Error("Search failed");
      const data = await res.json();
      setResults(Array.isArray(data) ? data : data.error ? [] : [data]);
    } catch {
      setError("Failed to fetch token data");
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 space-y-4">
      <div className="relative">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && search()}
          placeholder="Search token by name or paste address..."
          className="w-full bg-[var(--bg-tertiary)] border border-[var(--border)] rounded-xl px-4 py-3 pl-10 text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)] transition-colors"
        />
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-muted)]" />
        <button
          onClick={search}
          disabled={loading || !query.trim()}
          className="absolute right-2 top-1/2 -translate-y-1/2 px-3 py-1.5 text-xs font-medium bg-[var(--accent)] text-white rounded-lg disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[var(--accent-dim)] transition-colors"
        >
          {loading ? <Loader2 className="w-3 h-3 animate-spin" /> : "Search"}
        </button>
      </div>

      {error && (
        <div className="flex items-center gap-2 text-xs text-[var(--red)] bg-[var(--red)]/10 border border-[var(--red)]/20 rounded-lg px-3 py-2">
          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
          {error}
        </div>
      )}

      {loading && results.length === 0 && (
        <div className="space-y-3">
          {[1, 2].map((n) => (
            <div key={n} className="p-4 rounded-xl border border-[var(--border-subtle)]">
              <div className="flex items-center gap-3 mb-3">
                <div className="skeleton w-8 h-8 rounded-full" />
                <div className="space-y-1.5 flex-1">
                  <div className="skeleton h-3.5 w-24" />
                  <div className="skeleton h-3 w-12" />
                </div>
                <div className="space-y-1.5 text-right">
                  <div className="skeleton h-3.5 w-16 ml-auto" />
                  <div className="skeleton h-3 w-10 ml-auto" />
                </div>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div className="skeleton h-12 rounded-lg" />
                <div className="skeleton h-12 rounded-lg" />
                <div className="skeleton h-12 rounded-lg" />
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="space-y-3">
        {results.map((token) => (
          <div
            key={token.address}
            className="p-4 rounded-xl bg-[var(--bg-card)] border border-[var(--border-subtle)] card-interactive animate-fade-in"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                {token.imageUrl ? (
                  <img src={token.imageUrl} alt={token.symbol} className="w-9 h-9 rounded-full ring-1 ring-[var(--border)]" />
                ) : (
                  <div className="w-9 h-9 rounded-full bg-[var(--accent)]/15 flex items-center justify-center text-xs font-bold text-[var(--accent-light)] ring-1 ring-[var(--accent)]/20">
                    {token.symbol.slice(0, 2)}
                  </div>
                )}
                <div>
                  <p className="text-sm font-semibold text-[var(--text-primary)]">{token.name}</p>
                  <p className="text-xs text-[var(--text-muted)]">{token.symbol}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold text-[var(--text-primary)] tabular-nums">
                  ${formatPrice(token.price)}
                </p>
                <p className={`text-xs font-medium flex items-center gap-0.5 justify-end tabular-nums ${token.priceChange24h >= 0 ? "text-[var(--green)]" : "text-[var(--red)]"}`}>
                  {token.priceChange24h >= 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                  {token.priceChange24h >= 0 ? "+" : ""}{token.priceChange24h.toFixed(2)}%
                </p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <div className="p-2.5 rounded-lg bg-[var(--bg-primary)]/60">
                <div className="flex items-center gap-1 text-[11px] text-[var(--text-muted)] mb-1">
                  <BarChart3 className="w-2.5 h-2.5" /> Volume
                </div>
                <p className="text-xs font-medium text-[var(--text-primary)] tabular-nums">{formatUsd(token.volume24h)}</p>
              </div>
              <div className="p-2.5 rounded-lg bg-[var(--bg-primary)]/60">
                <div className="flex items-center gap-1 text-[11px] text-[var(--text-muted)] mb-1">
                  <Droplets className="w-2.5 h-2.5" /> Liquidity
                </div>
                <p className="text-xs font-medium text-[var(--text-primary)] tabular-nums">{formatUsd(token.liquidity)}</p>
              </div>
              <div className="p-2.5 rounded-lg bg-[var(--bg-primary)]/60">
                <div className="flex items-center gap-1 text-[11px] text-[var(--text-muted)] mb-1">
                  MCap
                </div>
                <p className="text-xs font-medium text-[var(--text-primary)] tabular-nums">{formatUsd(token.marketCap)}</p>
              </div>
            </div>

            <p className="mt-2.5 text-[11px] text-[var(--text-muted)] font-mono truncate">{token.address}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
