import type { Token, TokenOverview, Trade, TopHolder } from "@/types";

const SOL_ADDRESS = "So11111111111111111111111111111111111111112";

export const MOCK_TOKENS: Token[] = [
  {
    address: SOL_ADDRESS,
    symbol: "SOL",
    name: "Solana",
    logoURI: "https://raw.githubusercontent.com/solana-labs/token-list/main/assets/mainnet/So11111111111111111111111111111111111111112/logo.png",
    price: 142.58,
    priceChange24h: 3.24,
    volume24h: 2_400_000_000,
    marketCap: 68_000_000_000,
    liquidity: 500_000_000,
    holder: 1_200_000,
  },
  {
    address: "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v",
    symbol: "USDC",
    name: "USD Coin",
    logoURI: "https://raw.githubusercontent.com/solana-labs/token-list/main/assets/mainnet/EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v/logo.png",
    price: 1.0,
    priceChange24h: 0.01,
    volume24h: 890_000_000,
    marketCap: 32_000_000_000,
    liquidity: 800_000_000,
    holder: 2_500_000,
  },
  {
    address: "JUPyiwrYJFskUPiHa7hkeR8VUtAeFoSYbKedZNsDvCN",
    symbol: "JUP",
    name: "Jupiter",
    logoURI: "https://static.jup.ag/jup/icon.png",
    price: 0.89,
    priceChange24h: -2.15,
    volume24h: 45_000_000,
    marketCap: 1_200_000_000,
    liquidity: 12_000_000,
    holder: 180_000,
  },
  {
    address: "DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263",
    symbol: "BONK",
    name: "Bonk",
    logoURI: "https://arweave.net/hQiPZOsRNYGXD3BI9O9LHQF8R8P5L8ZJ8ZJ8ZJ8ZJ8",
    price: 0.0000234,
    priceChange24h: 8.42,
    volume24h: 28_000_000,
    marketCap: 1_500_000_000,
    liquidity: 8_000_000,
    holder: 650_000,
  },
  {
    address: "EKpQGSJtjMFqKZ9KQanSqYXRcF8fBopzLHYxdM65zcjm",
    symbol: "WIF",
    name: "dogwifhat",
    price: 1.82,
    priceChange24h: -5.67,
    volume24h: 120_000_000,
    marketCap: 1_800_000_000,
    liquidity: 15_000_000,
    holder: 220_000,
  },
  {
    address: "7GCihgDB8fe6KNjn2MYtkzZcRjQy3t9GHdC8uHYmW2hr",
    symbol: "POPCAT",
    name: "Popcat",
    price: 0.42,
    priceChange24h: 12.34,
    volume24h: 35_000_000,
    marketCap: 420_000_000,
    liquidity: 5_000_000,
    holder: 95_000,
  },
];

export function getMockTrendingTokens(limit = 20): Token[] {
  return MOCK_TOKENS.slice(0, limit);
}

export function getMockTokenOverview(address: string): TokenOverview {
  const token = MOCK_TOKENS.find((t) => t.address === address);
  if (token) {
    return {
      ...token,
      liquidity: token.liquidity ?? 0,
      holder: token.holder ?? 0,
    };
  }
  return {
    address,
    symbol: "TOKEN",
    name: "Unknown Token",
    price: 0.001,
    priceChange24h: 0,
    volume24h: 0,
    marketCap: 0,
    liquidity: 0,
    holder: 0,
  };
}

export function getMockTrades(address: string): Trade[] {
  const token = MOCK_TOKENS.find((t) => t.address === address);
  const basePrice = token?.price ?? 1;
  const now = Math.floor(Date.now() / 1000);

  return Array.from({ length: 20 }, (_, i) => ({
    txHash: `mock_tx_${i}_${address.slice(0, 8)}`,
    blockUnixTime: now - i * 30,
    side: i % 3 === 0 ? ("sell" as const) : ("buy" as const),
    price: basePrice * (1 + (Math.random() - 0.5) * 0.02),
    amount: Math.random() * 10000,
    volumeUSD: Math.random() * 5000,
    owner: `${address.slice(0, 4)}...mock${i}`,
  }));
}

export function getMockTopHolders(address: string): TopHolder[] {
  return Array.from({ length: 10 }, (_, i) => ({
    address: `${address.slice(0, 8)}${"1".repeat(32 - i)}${i}`,
    amount: 1_000_000 / (i + 1),
    percentage: 15 / (i + 1),
    rank: i + 1,
  }));
}

export function searchMockTokens(query: string): Token[] {
  const lower = query.toLowerCase();
  return MOCK_TOKENS.filter(
    (t) =>
      t.symbol.toLowerCase().includes(lower) ||
      t.name.toLowerCase().includes(lower),
  );
}
