"use client";

import { AlertCircle } from "lucide-react";
import { useTokenTrades } from "@/hooks/use-birdeye";
import { GlassPanel } from "@/components/GlassPanel";
import { TableSkeleton } from "@/components/LoadingSkeleton";
import { formatPrice, formatTime } from "@/utils/format";
import { cn } from "@/utils/format";

interface LiveTradesProps {
  address: string;
}

export function LiveTrades({ address }: LiveTradesProps) {
  const { data: trades, isLoading, isError } = useTokenTrades(address);

  return (
    <GlassPanel className="overflow-hidden">
      <div className="border-b border-white/10 px-4 py-3">
        <h3 className="font-semibold">Live Trades</h3>
      </div>

      <div className="max-h-[300px] overflow-y-auto scrollbar-thin">
        {isLoading && (
          <div className="p-4">
            <TableSkeleton rows={8} />
          </div>
        )}

        {isError && (
          <div className="flex items-center gap-2 p-4 text-sm text-red-400">
            <AlertCircle className="h-4 w-4" />
            Failed to load trades
          </div>
        )}

        {trades && trades.length === 0 && (
          <p className="p-4 text-sm text-muted-foreground">No recent trades</p>
        )}

        {trades && trades.length > 0 && (
          <table className="w-full text-sm">
            <thead className="sticky top-0 bg-black/60 backdrop-blur-sm">
              <tr className="text-left text-xs text-muted-foreground">
                <th className="px-4 py-2 font-medium">Time</th>
                <th className="px-4 py-2 font-medium">Price</th>
                <th className="px-4 py-2 font-medium">Amount</th>
                <th className="px-4 py-2 font-medium">Side</th>
              </tr>
            </thead>
            <tbody>
              {trades.map((trade) => (
                <tr
                  key={trade.txHash}
                  className="border-t border-white/5 transition-colors hover:bg-white/5"
                >
                  <td className="px-4 py-2 text-muted-foreground">
                    {formatTime(trade.blockUnixTime)}
                  </td>
                  <td className="px-4 py-2">{formatPrice(trade.price)}</td>
                  <td className="px-4 py-2">
                    {trade.amount.toLocaleString(undefined, {
                      maximumFractionDigits: 2,
                    })}
                  </td>
                  <td className="px-4 py-2">
                    <span
                      className={cn(
                        "rounded px-2 py-0.5 text-xs font-medium uppercase",
                        trade.side === "buy"
                          ? "bg-emerald-500/15 text-emerald-400"
                          : "bg-red-500/15 text-red-400",
                      )}
                    >
                      {trade.side}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </GlassPanel>
  );
}
