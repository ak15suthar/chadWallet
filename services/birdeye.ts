import type { Token, TokenOverview, Trade, TopHolder } from "@/types";

interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

async function fetchBirdEye<T>(
  params: Record<string, string>,
): Promise<T> {
  const searchParams = new URLSearchParams(params);
  const response = await fetch(`/api/birdeye?${searchParams.toString()}`);

  if (!response.ok) {
    const error = (await response.json()) as ApiResponse<never>;
    throw new Error(error.message ?? "Failed to fetch data");
  }

  const json = (await response.json()) as ApiResponse<T>;
  if (!json.success) {
    throw new Error(json.message ?? "Request failed");
  }

  return json.data;
}

export const birdeyeService = {
  getTrendingTokens: (limit = 20) =>
    fetchBirdEye<Token[]>({ action: "trending", limit: String(limit) }),

  getTokenOverview: (address: string) =>
    fetchBirdEye<TokenOverview>({ action: "overview", address }),

  getTrades: (address: string, limit = 50) =>
    fetchBirdEye<Trade[]>({
      action: "trades",
      address,
      limit: String(limit),
    }),

  getTopHolders: (address: string, limit = 20) =>
    fetchBirdEye<TopHolder[]>({
      action: "holders",
      address,
      limit: String(limit),
    }),

  searchTokens: (query: string, limit = 20) =>
    fetchBirdEye<Token[]>({
      action: "search",
      q: query,
      limit: String(limit),
    }),
};
