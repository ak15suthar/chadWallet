const BIRDEYE_BASE_URL = "https://public-api.birdeye.so";

interface BirdEyeRequestOptions {
  endpoint: string;
  params?: Record<string, string | number | undefined>;
}

export async function birdeyeFetch<T>({
  endpoint,
  params,
}: BirdEyeRequestOptions): Promise<T> {
  const apiKey = process.env.BIRDEYE_API_KEY;

  if (!apiKey) {
    throw new Error("BIRDEYE_API_KEY is not configured");
  }

  const url = new URL(`${BIRDEYE_BASE_URL}${endpoint}`);
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined) {
        url.searchParams.set(key, String(value));
      }
    });
  }

  const response = await fetch(url.toString(), {
    headers: {
      "X-API-KEY": apiKey,
      Accept: "application/json",
      "x-chain": "solana",
    },
    next: { revalidate: 30 },
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(
      `BirdEye API error (${response.status}): ${errorText || response.statusText}`,
    );
  }

  const json = (await response.json()) as T;
  return json;
}

export interface RawTrendingToken {
  address: string;
  symbol?: string;
  name?: string;
  logoURI?: string;
  price?: number;
  price24hChangePercent?: number;
  v24hUSD?: number;
  mc?: number;
  liquidity?: number;
  holder?: number;
}

export interface RawTokenOverview {
  address: string;
  symbol?: string;
  name?: string;
  logoURI?: string;
  price?: number;
  priceChange24hPercent?: number;
  v24hUSD?: number;
  mc?: number;
  liquidity?: number;
  holder?: number;
  supply?: number;
  fdv?: number;
  lastTradeUnixTime?: number;
}

export interface RawTrade {
  txHash: string;
  blockUnixTime: number;
  side: string;
  pricePair: number;
  tokenAmount: number;
  volumeUSD: number;
  owner: string;
}

export interface RawHolder {
  owner: string;
  uiAmount: number;
  percentage: number;
}

export function mapTrendingToken(raw: RawTrendingToken) {
  return {
    address: raw.address,
    symbol: raw.symbol ?? "???",
    name: raw.name ?? "Unknown",
    logoURI: raw.logoURI,
    price: raw.price ?? 0,
    priceChange24h: raw.price24hChangePercent ?? 0,
    volume24h: raw.v24hUSD ?? 0,
    marketCap: raw.mc ?? 0,
    liquidity: raw.liquidity,
    holder: raw.holder,
  };
}

export function mapTokenOverview(raw: RawTokenOverview) {
  return {
    address: raw.address,
    symbol: raw.symbol ?? "???",
    name: raw.name ?? "Unknown",
    logoURI: raw.logoURI,
    price: raw.price ?? 0,
    priceChange24h: raw.priceChange24hPercent ?? 0,
    volume24h: raw.v24hUSD ?? 0,
    marketCap: raw.mc ?? 0,
    liquidity: raw.liquidity ?? 0,
    holder: raw.holder ?? 0,
    supply: raw.supply,
    fdv: raw.fdv,
    lastTradeUnixTime: raw.lastTradeUnixTime,
  };
}

export function mapTrade(raw: RawTrade) {
  return {
    txHash: raw.txHash,
    blockUnixTime: raw.blockUnixTime,
    side: raw.side.toLowerCase() === "buy" ? ("buy" as const) : ("sell" as const),
    price: raw.pricePair,
    amount: raw.tokenAmount,
    volumeUSD: raw.volumeUSD,
    owner: raw.owner,
  };
}

export function mapHolder(raw: RawHolder, rank: number) {
  return {
    address: raw.owner,
    amount: raw.uiAmount,
    percentage: raw.percentage,
    rank,
  };
}

export async function getTrendingTokens(limit = 20) {
  const response = await birdeyeFetch<{
    success: boolean;
    data: { tokens: RawTrendingToken[] };
  }>({
    endpoint: "/defi/token_trending",
    params: { sort_by: "rank", sort_type: "asc", offset: 0, limit },
  });

  return (response.data?.tokens ?? []).map(mapTrendingToken);
}

export async function getTokenOverview(address: string) {
  const response = await birdeyeFetch<{
    success: boolean;
    data: RawTokenOverview;
  }>({
    endpoint: "/defi/token_overview",
    params: { address },
  });

  return mapTokenOverview(response.data);
}

export async function getTrades(address: string, limit = 50) {
  const response = await birdeyeFetch<{
    success: boolean;
    data: { items: RawTrade[] };
  }>({
    endpoint: "/defi/txs/token",
    params: { address, tx_type: "swap", sort_type: "desc", offset: 0, limit },
  });

  return (response.data?.items ?? []).map(mapTrade);
}

export async function getTopHolders(address: string, limit = 20) {
  const response = await birdeyeFetch<{
    success: boolean;
    data: { items: RawHolder[] };
  }>({
    endpoint: "/defi/v3/token/holder",
    params: { address, offset: 0, limit },
  });

  return (response.data?.items ?? []).map((item, index) =>
    mapHolder(item, index + 1),
  );
}

export async function searchTokens(query: string, limit = 20) {
  const response = await birdeyeFetch<{
    success: boolean;
    data: { items: RawTrendingToken[] };
  }>({
    endpoint: "/defi/v3/search",
    params: { keyword: query, chain: "solana", target: "token", limit },
  });

  return (response.data?.items ?? []).map(mapTrendingToken);
}
