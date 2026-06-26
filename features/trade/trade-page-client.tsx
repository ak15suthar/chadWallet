"use client";

import { useRouter } from "next/navigation";
import { useTokenOverview } from "@/hooks/use-birdeye";
import { Navbar } from "@/features/landing/navbar";
import { TokenSidebar } from "@/features/trade/token-sidebar";
import { TokenHeader } from "@/features/trade/token-header";
import { TradingViewChart } from "@/features/trade/trading-view-chart";
import { LiveTrades } from "@/features/trade/live-trades";
import { TopHolders } from "@/features/trade/top-holders";
import { TradePanelWrapper as TradePanel } from "@/features/trade/trade-panel-wrapper";
import { LoadingSkeleton } from "@/components/LoadingSkeleton";

interface TradePageClientProps {
  tokenAddress: string;
}

export function TradePageClient({ tokenAddress }: TradePageClientProps) {
  const router = useRouter();
  const { data: token } = useTokenOverview(tokenAddress);

  const handleSelectToken = (address: string) => {
    router.push(`/trade/${address}`);
  };

  return (
    <div className="min-h-screen">
      <Navbar />

      <main className="mx-auto max-w-[1600px] px-4 pb-8 pt-20 lg:px-6">
        <div className="grid gap-4 lg:grid-cols-12">
          {/* Left Panel - 25% */}
          <aside className="lg:col-span-3">
            <div className="sticky top-20 h-[calc(100vh-6rem)]">
              <TokenSidebar
                selectedAddress={tokenAddress}
                onSelect={handleSelectToken}
              />
            </div>
          </aside>

          {/* Center Panel - 50% */}
          <section className="space-y-4 lg:col-span-6">
            <TokenHeader address={tokenAddress} />
            <TradingViewChart
              symbol={token?.symbol ?? "SOL"}
              tokenAddress={tokenAddress}
            />
            <LiveTrades address={tokenAddress} />
            <TopHolders address={tokenAddress} />
          </section>

          {/* Right Panel - 25% */}
          <aside className="lg:col-span-3">
            <div className="sticky top-20">
              {token ? (
                <TradePanel
                  tokenAddress={tokenAddress}
                  tokenSymbol={token.symbol}
                />
              ) : (
                <LoadingSkeleton className="h-80 w-full rounded-2xl" />
              )}
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
