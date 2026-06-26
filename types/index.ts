export interface Token {
  address: string;
  symbol: string;
  name: string;
  logoURI?: string;
  price: number;
  priceChange24h: number;
  volume24h: number;
  marketCap: number;
  liquidity?: number;
  holder?: number;
}

export interface TokenOverview extends Token {
  liquidity: number;
  holder: number;
  supply?: number;
  fdv?: number;
  lastTradeUnixTime?: number;
}

export interface Trade {
  txHash: string;
  blockUnixTime: number;
  side: "buy" | "sell";
  price: number;
  amount: number;
  volumeUSD: number;
  owner: string;
}

export interface TopHolder {
  address: string;
  amount: number;
  percentage: number;
  rank: number;
}

export interface JupiterQuote {
  inputMint: string;
  outputMint: string;
  inAmount: string;
  outAmount: string;
  priceImpactPct: string;
  routePlan: unknown[];
}

export interface BirdEyeApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

export type SortOption = "volume" | "marketCap" | "priceChange" | "name";

export interface ApiError {
  message: string;
  status?: number;
}
