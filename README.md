# SolRouter DeFi Agent — Private Encrypted AI Intelligence

> **Your DeFi research is your edge. Don't let it become someone else's training data.**

A full-stack DeFi intelligence platform powered by [SolRouter](https://solrouter.com)'s end-to-end encrypted AI inference. Research tokens, audit wallets, discover trending alpha, and chat with AI — **all without your queries ever being visible to any server**.

Built for the [SolRouter: Ship With Encrypted AI](https://superteam.fun/earn/listing/solrouter-ship-with-encrypted-ai) bounty on Superteam Earn.

<img width="1773" height="1139" alt="Screenshot 2026-04-09 162943" src="https://github.com/user-attachments/assets/fa2b481a-dc1f-422c-bba2-f9945feedf75" />


<img width="2549" height="1231" alt="Screenshot 2026-04-09 162924" src="https://github.com/user-attachments/assets/7dd55161-afd6-4f65-9e13-81572300eedd" />

---

## Why Private AI for DeFi?

Every AI query you make today is logged. When you research a token, analyze a wallet, or develop a trading strategy using ChatGPT/Claude — that data is stored, analyzed, and potentially used for training. In DeFi, **your research IS your alpha**. Expose it, and you lose your edge.

SolRouter solves this with cryptographic guarantees:

```
You (Browser)
  ↓ Arcium RescueCipher encrypts prompt client-side (X25519)
SolRouter Backend — CANNOT decrypt, routes blindly
  ↓
AWS Nitro TEE — Hardware-isolated decryption → AI inference → Encrypt response
  ↓
SolRouter Backend — Still can't see anything
  ↓
You (Browser) — Decrypt with ephemeral private key
```

**Zero knowledge. End-to-end encrypted. Verifiable on Solana.**

---

## Features

### Encrypted Chat
General-purpose encrypted AI chat. Your prompts are encrypted before leaving your browser using Arcium's RescueCipher, processed inside AWS Nitro TEEs, and responses encrypted back to you. The SolRouter server never sees plaintext.

### Private Token Analysis
Research any Solana token with live data from DexScreener and Jupiter. Get AI-powered analysis of price action, liquidity risks, volume patterns, and red flags — all encrypted. No one knows what tokens you're researching.

### Encrypted Wallet Audit
Paste any Solana wallet address to analyze holdings, token positions, and portfolio composition. The AI provides risk assessments and optimization suggestions. The wallet address and analysis stay completely private.

### Private Alpha Discovery
Browse trending tokens on Solana with live data. Get AI analysis of which trends look legitimate, volume-to-liquidity ratios, and early signals — without revealing your interest in these tokens.

### Encrypted Web Research
Full web search powered by SolRouter's live search capability, with end-to-end encryption. Research any topic with current data while keeping your queries private.

### Chat History with PostgreSQL
All conversations are persisted per wallet address using Prisma + PostgreSQL. Switch between past chats, continue previous research, and maintain a private chat history that follows your wallet.

### Multi-Model Support
Switch between 5 AI models based on your needs:
| Model | Provider | Cost (in/out per 1M tokens) |
|-------|----------|-----------------------------|
| GPT-OSS 20B | Nosana (decentralized) | $0.15 / $0.30 |
| Gemini Flash | Google | $0.075 / $0.30 |
| Claude Sonnet | Anthropic | $3.00 / $15.00 |
| Claude Sonnet 4 | Anthropic | $3.00 / $15.00 |
| GPT-4o Mini | OpenAI | $0.15 / $0.60 |

---

## Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    Next.js Frontend                          │
│  ┌──────────┐  ┌──────────────┐  ┌────────────────────┐    │
│  │ Sidebar   │  │ Chat UI      │  │ DeFi Panels        │    │
│  │ (modes +  │  │ (messages,   │  │ (token search,     │    │
│  │  history) │  │  markdown,   │  │  wallet audit,     │    │
│  │           │  │  BRAID trace)│  │  trending)         │    │
│  └──────────┘  └──────┬───────┘  └─────────┬──────────┘    │
│                        │                     │               │
│                 ┌──────┴─────────────────────┴──────┐       │
│                 │         API Routes (Next.js)       │       │
│                 │  /api/chat     /api/token          │       │
│                 │  /api/balance  /api/trending       │       │
│                 │  /api/wallet   /api/user           │       │
│                 │  /api/chats    /api/chats/:id/msgs │       │
│                 └──────┬─────────────────────────────┘       │
└─────────────────────────┼─────────────────────────────────────┘
                          │
          ┌───────────────┼───────────────────────┐
          │               │                       │
  ┌───────┴────────┐  ┌──┴──────────┐  ┌────────┴──────┐
  │ SolRouter SDK  │  │ DexScreener │  │ Solana RPC    │
  │ (encrypted AI) │  │ API         │  │ (wallet data) │
  │                │  │ (token data)│  │               │
  │ ┌────────────┐ │  └─────────────┘  └───────────────┘
  │ │ Arcium     │ │
  │ │ RescueCipher│ │         ┌──────────────────┐
  │ │ (X25519)   │ │         │ PostgreSQL (DB)  │
  │ └─────┬──────┘ │         │ Users, Chats,    │
  │       │        │         │ Messages         │
  │  ┌────┴─────┐  │         └──────────────────┘
  │  │AWS Nitro │  │
  │  │TEE       │  │
  │  └──────────┘  │
  └────────────────┘
```

---

## Getting Started

### Prerequisites
- Node.js 18+
- A SolRouter account ([create one here](https://solrouter.com) — connect wallet, no KYC)
- Fund your SolRouter account with devnet USDC from [Circle Faucet](https://faucet.circle.com)
- A [Privy](https://dashboard.privy.io) app ID for wallet authentication
- A PostgreSQL database (recommended: [Neon](https://neon.tech) free tier)

### Installation

```bash
git clone https://github.com/PranayHaldiya/solrouter-defi-agent.git
cd solrouter-defi-agent
npm install
```

### Configuration

```bash
cp .env.example .env.local
```

Edit `.env.local` with your credentials:

```env
NEXT_PUBLIC_PRIVY_APP_ID=your-privy-app-id
SOLROUTER_API_KEY=sk_solrouter_your_key_here
DATABASE_URL=postgresql://user:password@host:5432/solrouter?sslmode=require
```

### Database Setup

```bash
npx prisma db push
```

This creates the database tables (User, Chat, Message) from the Prisma schema.

### Run

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Connect your Solana wallet (Phantom, Solflare, or use email login) and start chatting with encrypted AI.

### Build for Production

```bash
npm run build
npm start
```

---

## Tech Stack

- **Framework**: Next.js 16 (App Router, TypeScript)
- **Styling**: Tailwind CSS v4, shadcn/ui components
- **Auth**: Privy (Solana wallet connection + email login)
- **Encryption**: `@solrouter/sdk` (Arcium RescueCipher, X25519 key exchange)
- **AI Models**: GPT-OSS 20B, Gemini Flash, Claude Sonnet, GPT-4o Mini
- **Database**: PostgreSQL via Prisma ORM (chat persistence per wallet)
- **Data Sources**: DexScreener API, Jupiter Aggregator, Solana RPC
- **Markdown**: Streamdown (streaming markdown renderer with syntax highlighting)
- **UI**: Lucide icons, shadcn/ui (Button, Card, Select, Sheet, Badge, etc.)

---

## How It Works

1. **Connect Wallet** — Sign in with Phantom, Solflare, or email via Privy
2. **Choose a Mode** — Chat, Token Analysis, Wallet Audit, Trending, or Research
3. **Ask Anything** — Your prompt is encrypted client-side with Arcium RescueCipher
4. **Private Inference** — SolRouter routes the encrypted blob to AWS Nitro TEEs
5. **Get Results** — Response is encrypted back to you and decrypted in your browser
6. **Chat History** — Conversations persist per wallet address in PostgreSQL

No one — not SolRouter, not the AI provider, not us — ever sees your plaintext queries.

---

## Why Private Inference Matters for This Use Case

1. **Trading Strategy Privacy**: When you research a token's fundamentals, you're revealing your trading interest. In a world where AI providers mine user data, your research queries become someone else's signal.

2. **Wallet Intelligence**: Querying wallet holdings and positions reveals who you're watching. Private inference means your surveillance targets stay invisible.

3. **Competitive Edge**: DeFi alpha has a short half-life. The moment your research process is visible, your edge evaporates. Encrypted inference preserves information asymmetry.

4. **Regulatory Shield**: As crypto regulation tightens, having a verifiable privacy audit trail (on-chain attestations) provides compliance evidence that user data was never exposed.

---

## Project Structure

```
src/
├── app/
│   ├── page.tsx              # Main dashboard with auth gating and chat state
│   ├── layout.tsx            # Root layout with Privy provider and dark theme
│   ├── globals.css           # Tailwind v4 theme tokens and Streamdown styles
│   └── api/
│       ├── chat/route.ts     # Encrypted chat via SolRouter SDK
│       ├── balance/route.ts  # USDC balance check
│       ├── token/route.ts    # Token search via DexScreener
│       ├── trending/route.ts # Trending tokens
│       ├── wallet/route.ts   # Wallet analysis via Solana RPC
│       ├── user/route.ts     # User findOrCreate and settings
│       └── chats/
│           ├── route.ts      # List and create chats
│           └── [chatId]/
│               └── messages/
│                   └── route.ts  # Get and save messages
├── components/
│   ├── chat/
│   │   ├── ChatInterface.tsx # Chat with DB persistence and quick prompts
│   │   └── MessageBubble.tsx # Messages with Streamdown markdown and encryption badges
│   ├── defi/
│   │   ├── TokenSearch.tsx   # Token search with live DexScreener data
│   │   ├── TrendingPanel.tsx # Trending tokens leaderboard
│   │   └── WalletSearch.tsx  # Wallet audit with holdings breakdown
│   ├── layout/
│   │   ├── Sidebar.tsx       # Navigation with mode switching and chat history
│   │   ├── Header.tsx        # Model selector, encryption toggle, wallet button
│   │   └── WalletButton.tsx  # Privy wallet connect/disconnect
│   ├── landing/
│   │   └── ConnectScreen.tsx # Landing page for unauthenticated users
│   ├── providers/
│   │   └── PrivyWrapper.tsx  # Privy SDK configuration (Solana-only)
│   └── ui/                   # shadcn/ui component primitives
├── generated/
│   └── prisma/               # Generated Prisma client
├── lib/
│   ├── prisma.ts             # Prisma client singleton
│   ├── solrouter.ts          # SolRouter SDK client factory
│   ├── prompts.ts            # System prompts per agent mode
│   ├── utils.ts              # cn() utility for Tailwind class merging
│   ├── format.ts             # Number/address formatting helpers
│   └── tools/
│       ├── token-price.ts    # DexScreener token data integration
│       ├── trending.ts       # Trending tokens data
│       └── wallet.ts         # Solana RPC wallet queries
├── types/
│   └── index.ts              # TypeScript interfaces and model definitions
prisma/
└── schema.prisma             # User, Chat, Message models
```

---

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `NEXT_PUBLIC_PRIVY_APP_ID` | Yes | Privy app ID for wallet auth |
| `SOLROUTER_API_KEY` | Yes | SolRouter API key (sk_solrouter_...) |
| `DATABASE_URL` | Yes | PostgreSQL connection string |
| `SOLROUTER_BASE_URL` | No | Custom SolRouter backend URL |
| `HELIUS_API_KEY` | No | Helius RPC for enhanced wallet data |

---

## License

MIT

---

Built with privacy · Powered by [SolRouter](https://solrouter.com) & [Arcium](https://arcium.com) · Live on [Solana](https://solana.com)
