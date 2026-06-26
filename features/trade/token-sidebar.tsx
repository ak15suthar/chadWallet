"use client";

import { useState, useMemo, useCallback } from "react";
import { Search, ArrowUpDown } from "lucide-react";
import { useTrendingTokens, useSearchTokens } from "@/hooks/use-birdeye";
import { GlassPanel } from "@/components/GlassPanel";
import { Input } from "@/components/ui/input";
import { TokenCard } from "@/components/TokenCard";
import { TokenListSkeleton } from "@/components/LoadingSkeleton";
import type { SortOption, Token } from "@/types";

interface TokenSidebarProps {
  selectedAddress: string;
  onSelect: (address: string) => void;
}

function sortTokens(tokens: Token[], sortBy: SortOption): Token[] {
  const sorted = [...tokens];
  switch (sortBy) {
    case "volume":
      return sorted.sort((a, b) => b.volume24h - a.volume24h);
    case "marketCap":
      return sorted.sort((a, b) => b.marketCap - a.marketCap);
    case "priceChange":
      return sorted.sort((a, b) => b.priceChange24h - a.priceChange24h);
    case "name":
      return sorted.sort((a, b) => a.symbol.localeCompare(b.symbol));
    default:
      return sorted;
  }
}

export function TokenSidebar({ selectedAddress, onSelect }: TokenSidebarProps) {
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("volume");

  const { data: trending, isLoading: trendingLoading } = useTrendingTokens(50);
  const { data: searchResults, isLoading: searchLoading } = useSearchTokens(
    search,
    search.length >= 2,
  );

  const tokens = useMemo(() => {
    const source = search.length >= 2 ? searchResults : trending;
    if (!source) return [];
    return sortTokens(source, sortBy);
  }, [search, searchResults, trending, sortBy]);

  const cycleSort = useCallback(() => {
    const options: SortOption[] = ["volume", "marketCap", "priceChange", "name"];
    const currentIndex = options.indexOf(sortBy);
    setSortBy(options[(currentIndex + 1) % options.length]);
  }, [sortBy]);

  const isLoading = search.length >= 2 ? searchLoading : trendingLoading;

  return (
    <GlassPanel className="flex h-full flex-col overflow-hidden">
      <div className="border-b border-white/10 p-4">
        <h2 className="mb-3 font-semibold">Trending</h2>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search tokens..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <button
          type="button"
          onClick={cycleSort}
          className="mt-2 flex items-center gap-1 text-xs text-muted-foreground transition-colors hover:text-white"
        >
          <ArrowUpDown className="h-3 w-3" />
          Sort: {sortBy}
        </button>
      </div>

      <div className="flex-1 overflow-y-auto scrollbar-thin p-2">
        {isLoading && <TokenListSkeleton count={10} />}

        {!isLoading && tokens.length === 0 && (
          <p className="p-4 text-center text-sm text-muted-foreground">
            No tokens found
          </p>
        )}

        {!isLoading &&
          tokens.map((token) => (
            <TokenCard
              key={token.address}
              token={token}
              variant="compact"
              selected={token.address === selectedAddress}
              onClick={() => onSelect(token.address)}
              className="mb-2 w-full border-0 bg-transparent p-3 hover:bg-white/5"
            />
          ))}
      </div>
    </GlassPanel>
  );
}
