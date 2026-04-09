export interface Message {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
  encrypted: boolean;
  model?: string;
  cost?: number;
  usage?: {
    promptTokens: number;
    completionTokens: number;
    totalTokens: number;
  };
  privacyAttestationId?: string;
  toolCalls?: ToolCall[];
  braidTrace?: BraidTrace;
  timestamp: number;
}

export interface ToolCall {
  tool: string;
  args: Record<string, unknown>;
  result?: string;
}

export interface BraidTrace {
  grdId: string;
  grdMermaid: string;
  intent: string;
  nodes: Array<{
    nodeId: string;
    label: string;
    type: string;
    status: string;
    durationMs?: number;
    tokensUsed?: number;
  }>;
  totalDurationMs: number;
  totalTokens: number;
  ppd?: number;
}

export interface TokenData {
  name: string;
  symbol: string;
  address: string;
  price: number;
  priceChange24h: number;
  volume24h: number;
  liquidity: number;
  marketCap: number;
  fdv: number;
  imageUrl?: string;
}

export interface WalletData {
  address: string;
  solBalance: number;
  tokens: Array<{
    symbol: string;
    mint: string;
    amount: number;
    usdValue?: number;
  }>;
  totalValueUsd: number;
}

export interface TrendingToken {
  name: string;
  symbol: string;
  address: string;
  price: number;
  priceChange24h: number;
  volume24h: number;
  imageUrl?: string;
}

export type AgentMode =
  | "chat"
  | "token-analysis"
  | "wallet-audit"
  | "trending"
  | "research";

export type ModelId =
  | "gpt-oss-20b"
  | "gemini-flash"
  | "claude-sonnet"
  | "claude-sonnet-4"
  | "gpt-4o-mini";

export const MODELS: Record<ModelId, { name: string; cost: string; provider: string; apiId: string; free: boolean }> = {
  "gpt-oss-20b": { name: "GPT-OSS 20B", cost: "Free", provider: "Nosana", apiId: "nosana:gpt-oss:20b", free: true },
  "gemini-flash": { name: "Gemini Flash", cost: "$0.075 / $0.30", provider: "Google", apiId: "gemini:gemini-2.0-flash-exp", free: false },
  "claude-sonnet": { name: "Claude Sonnet", cost: "$3.00 / $15.00", provider: "Anthropic", apiId: "claude:claude-3-5-sonnet-20241022", free: false },
  "claude-sonnet-4": { name: "Claude Sonnet 4", cost: "$3.00 / $15.00", provider: "Anthropic", apiId: "claude:claude-sonnet-4-20250514", free: false },
  "gpt-4o-mini": { name: "GPT-4o Mini", cost: "$0.15 / $0.60", provider: "OpenAI", apiId: "openai:gpt-4o-mini", free: false },
};
