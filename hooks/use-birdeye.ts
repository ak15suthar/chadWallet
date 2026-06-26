"use client";

import { useQuery } from "@tanstack/react-query";
import { birdeyeService } from "@/services/birdeye";

export function useTrendingTokens(limit = 20) {
  return useQuery({
    queryKey: ["trending-tokens", limit],
    queryFn: () => birdeyeService.getTrendingTokens(limit),
    staleTime: 30_000,
    refetchInterval: 60_000,
    retry: 3,
  });
}

export function useTokenOverview(address: string) {
  return useQuery({
    queryKey: ["token-overview", address],
    queryFn: () => birdeyeService.getTokenOverview(address),
    enabled: Boolean(address),
    staleTime: 15_000,
    refetchInterval: 30_000,
    retry: 3,
  });
}

export function useTokenTrades(address: string, limit = 50) {
  return useQuery({
    queryKey: ["token-trades", address, limit],
    queryFn: () => birdeyeService.getTrades(address, limit),
    enabled: Boolean(address),
    staleTime: 5_000,
    refetchInterval: 5_000,
    retry: 3,
  });
}

export function useTopHolders(address: string, limit = 20) {
  return useQuery({
    queryKey: ["top-holders", address, limit],
    queryFn: () => birdeyeService.getTopHolders(address, limit),
    enabled: Boolean(address),
    staleTime: 60_000,
    retry: 3,
  });
}

export function useSearchTokens(query: string, enabled = true) {
  return useQuery({
    queryKey: ["search-tokens", query],
    queryFn: () => birdeyeService.searchTokens(query),
    enabled: enabled && query.length >= 2,
    staleTime: 30_000,
    retry: 2,
  });
}
