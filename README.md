# ChadWallet

A premium Solana trading MVP built with Next.js 15, React 19, and modern Web3 tooling. Trade tokens faster with real-time data, beautiful charts, and a secure wallet experience.

![ChadWallet](public/logo.png)

## Features

- **Landing Page** — Animated hero, token marquees, trending tokens, feature cards, and download section
- **Trading Page** — Three-panel layout with token sidebar, TradingView charts, live trades, top holders, and Jupiter quote integration
- **BirdEye Integration** — Server-side API layer with TanStack Query caching, loading states, and error handling
- **Privy Authentication** — Google & Apple login with Solana wallet support
- **Premium Design** — Dark glassmorphism theme with purple/blue gradients and Framer Motion animations

## Tech Stack

| Category | Technology |
|----------|-----------|
| Framework | Next.js 15 (App Router) |
| UI | React 19, TypeScript, TailwindCSS, shadcn/ui |
| Animation | Framer Motion |
| Data | TanStack Query |
| Auth | Privy (Google, Apple, Solana) |
| APIs | BirdEye, Jupiter Quote, TradingView |
| Deploy | Vercel |

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- BirdEye API key ([docs.birdeye.so](https://docs.birdeye.so))
- Privy App ID ([dashboard.privy.io](https://dashboard.privy.io))

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd chadWallet

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local
```

### Environment Variables

Create a `.env.local` file:

```env
# BirdEye API (server-side only)
BIRDEYE_API_KEY=your_birdeye_api_key_here

# Privy Authentication (client-side)
NEXT_PUBLIC_PRIVY_APP_ID=your_privy_app_id_here
```

| Variable | Required | Description |
|----------|----------|-------------|
| `BIRDEYE_API_KEY` | Recommended | BirdEye API key for live token data. Without it, mock data is used. |
| `NEXT_PUBLIC_PRIVY_APP_ID` | Optional | Privy app ID for authentication. Without it, sign-in shows a config prompt. |

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Production Build

```bash
npm run build
npm start
```

## Deployment (Vercel)

1. Push your code to GitHub
2. Import the project in [Vercel](https://vercel.com)
3. Add environment variables in Project Settings → Environment Variables:
   - `BIRDEYE_API_KEY`
   - `NEXT_PUBLIC_PRIVY_APP_ID`
4. Deploy — no additional configuration needed

## Project Structure

```
chadWallet/
├── app/                    # Next.js App Router pages & API routes
│   ├── api/birdeye/        # BirdEye API proxy (server-side)
│   ├── trade/[token]/      # Trading page
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Landing page
│   └── globals.css         # Global styles & theme
├── components/             # Reusable UI components
│   ├── ui/                 # shadcn/ui primitives
│   ├── TokenCard.tsx
│   ├── Marquee.tsx
│   ├── TradePanel.tsx
│   └── ...
├── features/               # Feature-specific components
│   ├── auth/               # Privy authentication
│   ├── landing/            # Landing page sections
│   └── trade/              # Trading page sections
├── hooks/                  # Custom React hooks
│   ├── use-birdeye.ts      # TanStack Query hooks
│   └── use-toast.ts
├── lib/                    # Server-side utilities
│   ├── birdeye.ts          # BirdEye API client
│   └── mock-data.ts        # Fallback mock data
├── providers/              # React context providers
├── services/               # Client-side API services
├── types/                  # TypeScript type definitions
└── utils/                  # Shared utilities
```

## Routes

| Route | Description |
|-------|-------------|
| `/` | Landing page with hero, trending tokens, features |
| `/trade/[token]` | Trading page for a specific token address |

## API Layer

All BirdEye calls go through a dedicated server-side layer:

- `lib/birdeye.ts` — Server-side BirdEye client
- `app/api/birdeye/route.ts` — API route proxy
- `services/birdeye.ts` — Client-side service (never calls BirdEye directly)
- `hooks/use-birdeye.ts` — TanStack Query hooks with caching & retry

## License

MIT
