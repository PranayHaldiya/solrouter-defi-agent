import type { TokenData } from "@/types";

const DEXSCREENER_API = "https://api.dexscreener.com/latest/dex";

export async function getTokenByAddress(address: string): Promise<TokenData | null> {
  try {
    const res = await fetch(`${DEXSCREENER_API}/tokens/${address}`, {
      next: { revalidate: 30 },
    });
    if (!res.ok) return null;

    const data = await res.json();
    const pair = data.pairs?.[0];
    if (!pair) return null;

    return {
      name: pair.baseToken.name,
      symbol: pair.baseToken.symbol,
      address: pair.baseToken.address,
      price: parseFloat(pair.priceUsd || "0"),
      priceChange24h: pair.priceChange?.h24 || 0,
      volume24h: pair.volume?.h24 || 0,
      liquidity: pair.liquidity?.usd || 0,
      marketCap: pair.marketCap || 0,
      fdv: pair.fdv || 0,
      imageUrl: pair.info?.imageUrl,
    };
  } catch {
    return null;
  }
}

export async function searchToken(query: string): Promise<TokenData[]> {
  try {
    const res = await fetch(
      `https://api.dexscreener.com/latest/dex/search?q=${encodeURIComponent(query)}`,
      { next: { revalidate: 30 } }
    );
    if (!res.ok) return [];

    const data = await res.json();
    const pairs = data.pairs?.slice(0, 5) || [];

    return pairs.map(
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (pair: any): TokenData => ({
        name: pair.baseToken.name,
        symbol: pair.baseToken.symbol,
        address: pair.baseToken.address,
        price: parseFloat(pair.priceUsd || "0"),
        priceChange24h: pair.priceChange?.h24 || 0,
        volume24h: pair.volume?.h24 || 0,
        liquidity: pair.liquidity?.usd || 0,
        marketCap: pair.marketCap || 0,
        fdv: pair.fdv || 0,
        imageUrl: pair.info?.imageUrl,
      })
    );
  } catch {
    return [];
  }
}

