import { TradePageClient } from "@/features/trade/trade-page-client";

interface TradePageProps {
  params: Promise<{ token: string }>;
}

export default async function TradePage({ params }: TradePageProps) {
  const { token } = await params;

  return <TradePageClient tokenAddress={token} />;
}
