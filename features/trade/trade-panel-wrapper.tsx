"use client";

import dynamic from "next/dynamic";
import { Button } from "@/components/ui/button";

const PrivyTradePanel = dynamic(
  () => import("@/components/TradePanel").then((mod) => mod.TradePanel),
  { ssr: false },
);

interface TradePanelWrapperProps {
  tokenAddress: string;
  tokenSymbol: string;
}

function TradePanelFallback({
  tokenSymbol,
}: {
  tokenSymbol: string;
}) {
  return (
    <div className="glass rounded-2xl p-4 space-y-4">
      <p className="font-semibold">Trade {tokenSymbol}</p>
      <Button className="w-full" disabled variant="secondary">
        Configure Privy to enable trading
      </Button>
    </div>
  );
}

export function TradePanelWrapper({
  tokenAddress,
  tokenSymbol,
}: TradePanelWrapperProps) {
  const hasPrivy = Boolean(process.env.NEXT_PUBLIC_PRIVY_APP_ID);

  if (!hasPrivy) {
    return <TradePanelFallback tokenSymbol={tokenSymbol} />;
  }

  return (
    <PrivyTradePanel
      tokenAddress={tokenAddress}
      tokenSymbol={tokenSymbol}
    />
  );
}
