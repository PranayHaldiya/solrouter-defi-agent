import type { WalletData } from "@/types";

const HELIUS_RPC = "https://mainnet.helius-rpc.com/?api-key=";
const PUBLIC_RPC = "https://api.mainnet-beta.solana.com";

function getRpcUrl(): string {
  const heliusKey = process.env.HELIUS_API_KEY;
  if (heliusKey) return `${HELIUS_RPC}${heliusKey}`;
  return PUBLIC_RPC;
}

export async function getWalletData(address: string): Promise<WalletData | null> {
  try {
    const rpcUrl = getRpcUrl();

    const solBalanceRes = await fetch(rpcUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        jsonrpc: "2.0",
        id: 1,
        method: "getBalance",
        params: [address],
      }),
    });
    const solData = await solBalanceRes.json();
    const solBalance = (solData.result?.value || 0) / 1e9;

    const tokenRes = await fetch(rpcUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        jsonrpc: "2.0",
        id: 2,
        method: "getTokenAccountsByOwner",
        params: [
          address,
          { programId: "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA" },
          { encoding: "jsonParsed" },
        ],
      }),
    });
    const tokenData = await tokenRes.json();

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const tokens = (tokenData.result?.value || []).map((account: any) => {
      const info = account.account.data.parsed.info;
      return {
        symbol: info.mint.slice(0, 6) + "...",
        mint: info.mint,
        amount: info.tokenAmount.uiAmount || 0,
      };
    }).filter((t: { amount: number }) => t.amount > 0);

    return {
      address,
      solBalance,
      tokens,
      totalValueUsd: 0,
    };
  } catch {
    return null;
  }
}
