import type { TrendingToken } from "@/types";

export async function getTrendingTokens(): Promise<TrendingToken[]> {
  try {
    const res = await fetch(
      "https://api.dexscreener.com/token-boosts/latest/v1",
      { next: { revalidate: 60 } }
    );
    if (!res.ok) return [];

    const data = await res.json();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const solanaTokens = (data || []).filter((t: any) => t.chainId === "solana");

    const tokens: TrendingToken[] = [];

    for (const token of solanaTokens.slice(0, 10)) {
      try {
        const pairRes = await fetch(
          `https://api.dexscreener.com/latest/dex/tokens/${token.tokenAddress}`
        );
        if (!pairRes.ok) continue;
        const pairData = await pairRes.json();
        const pair = pairData.pairs?.[0];
        if (!pair) continue;

        tokens.push({
          name: pair.baseToken.name,
          symbol: pair.baseToken.symbol,
          address: token.tokenAddress,
          price: parseFloat(pair.priceUsd || "0"),
          priceChange24h: pair.priceChange?.h24 || 0,
          volume24h: pair.volume?.h24 || 0,
          imageUrl: pair.info?.imageUrl,
        });
      } catch {
        continue;
      }
    }

    return tokens;
  } catch {
    return [];
  }
}
