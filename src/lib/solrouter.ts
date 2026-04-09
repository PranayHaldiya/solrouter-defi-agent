import { SolRouter } from "@solrouter/sdk";

export function createSolRouterClient(): SolRouter {
  return new SolRouter({ apiKey: getApiKey(), encrypted: true });
}

export function getApiKey(): string {
  const envKey = process.env.SOLROUTER_API_KEY;
  if (envKey) return envKey;
  throw new Error("SOLROUTER_API_KEY environment variable is not set.");
}

export const AGENT_BASE_URL =
  process.env.SOLROUTER_BASE_URL || "https://solrouter-obb4.onrender.com";
