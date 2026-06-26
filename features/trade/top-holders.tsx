"use client";

import { AlertCircle } from "lucide-react";
import { useTopHolders } from "@/hooks/use-birdeye";
import { GlassPanel } from "@/components/GlassPanel";
import { TableSkeleton } from "@/components/LoadingSkeleton";
import { formatAddress, formatCompact } from "@/utils/format";

interface TopHoldersProps {
  address: string;
}

export function TopHolders({ address }: TopHoldersProps) {
  const { data: holders, isLoading, isError } = useTopHolders(address);

  return (
    <GlassPanel className="overflow-hidden">
      <div className="border-b border-white/10 px-4 py-3">
        <h3 className="font-semibold">Top Holders</h3>
      </div>

      <div className="max-h-[250px] overflow-y-auto scrollbar-thin">
        {isLoading && (
          <div className="p-4">
            <TableSkeleton rows={6} />
          </div>
        )}

        {isError && (
          <div className="flex items-center gap-2 p-4 text-sm text-red-400">
            <AlertCircle className="h-4 w-4" />
            Failed to load holders
          </div>
        )}

        {holders && holders.length === 0 && (
          <p className="p-4 text-sm text-muted-foreground">No holder data</p>
        )}

        {holders && holders.length > 0 && (
          <table className="w-full text-sm">
            <thead className="sticky top-0 bg-black/60 backdrop-blur-sm">
              <tr className="text-left text-xs text-muted-foreground">
                <th className="px-4 py-2 font-medium">#</th>
                <th className="px-4 py-2 font-medium">Wallet</th>
                <th className="px-4 py-2 font-medium">%</th>
                <th className="px-4 py-2 font-medium">Amount</th>
              </tr>
            </thead>
            <tbody>
              {holders.map((holder) => (
                <tr
                  key={holder.address}
                  className="border-t border-white/5 transition-colors hover:bg-white/5"
                >
                  <td className="px-4 py-2 text-muted-foreground">
                    {holder.rank}
                  </td>
                  <td className="px-4 py-2 font-mono text-xs">
                    {formatAddress(holder.address, 6)}
                  </td>
                  <td className="px-4 py-2">
                    {holder.percentage.toFixed(2)}%
                  </td>
                  <td className="px-4 py-2">
                    {formatCompact(holder.amount)}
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
