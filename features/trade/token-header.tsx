"use client";

import Image from "next/image";
import { AlertCircle } from "lucide-react";
import { useTokenOverview } from "@/hooks/use-birdeye";
import { GlassPanel } from "@/components/GlassPanel";
import { PriceBadge } from "@/components/PriceBadge";
import { StatCard } from "@/components/StatCard";
import { LoadingSkeleton } from "@/components/LoadingSkeleton";
import { formatCompact, formatPrice } from "@/utils/format";

interface TokenHeaderProps {
  address: string;
}

export function TokenHeader({ address }: TokenHeaderProps) {
  const { data: token, isLoading, isError } = useTokenOverview(address);

  if (isLoading) {
    return (
      <GlassPanel className="p-6">
        <div className="flex items-center gap-4">
          <LoadingSkeleton className="h-14 w-14 rounded-full" />
          <div className="flex-1 space-y-2">
            <LoadingSkeleton className="h-6 w-32" />
            <LoadingSkeleton className="h-4 w-48" />
          </div>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {Array.from({ length: 5 }).map((_, i) => (
            <LoadingSkeleton key={i} className="h-16" />
          ))}
        </div>
      </GlassPanel>
    );
  }

  if (isError || !token) {
    return (
      <GlassPanel className="flex items-center gap-3 p-6 text-red-400">
        <AlertCircle className="h-5 w-5" />
        <p>Failed to load token data</p>
      </GlassPanel>
    );
  }

  return (
    <GlassPanel className="p-4 sm:p-6">
      <div className="flex flex-wrap items-center gap-4">
        <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full bg-white/10">
          {token.logoURI ? (
            <Image
              src={token.logoURI}
              alt={token.symbol}
              fill
              className="object-cover"
              sizes="56px"
              unoptimized
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-lg font-bold text-violet-400">
              {token.symbol.slice(0, 2)}
            </div>
          )}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-2xl font-bold">{token.name}</h1>
            <span className="text-muted-foreground">{token.symbol}</span>
            <PriceBadge value={token.priceChange24h} />
          </div>
          <p className="mt-1 text-3xl font-bold">{formatPrice(token.price)}</p>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        <StatCard label="24h Volume" value={formatCompact(token.volume24h)} />
        <StatCard label="Market Cap" value={formatCompact(token.marketCap)} />
        <StatCard label="Liquidity" value={formatCompact(token.liquidity)} />
        <StatCard label="Holders" value={formatCompact(token.holder)} />
        <StatCard label="24h Change" value={`${token.priceChange24h.toFixed(2)}%`} />
      </div>
    </GlassPanel>
  );
}
