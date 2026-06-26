"use client";

import { useState, useEffect } from "react";
import { usePrivy } from "@privy-io/react-auth";
import { Clock } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { GlassPanel } from "@/components/GlassPanel";
import { getJupiterQuote, SOL_MINT } from "@/services/jupiter";

interface TradePanelProps {
  tokenAddress: string;
  tokenSymbol: string;
}

export function TradePanel({ tokenAddress, tokenSymbol }: TradePanelProps) {
  const { authenticated, login } = usePrivy();
  const [side, setSide] = useState<"buy" | "sell">("buy");
  const [amount, setAmount] = useState("");
  const [slippage, setSlippage] = useState("0.5");
  const [estimatedOutput, setEstimatedOutput] = useState<string | null>(null);
  const [quoteLoading, setQuoteLoading] = useState(false);

  useEffect(() => {
    if (!amount || parseFloat(amount) <= 0) {
      setEstimatedOutput(null);
      return;
    }

    const fetchQuote = async () => {
      setQuoteLoading(true);
      try {
        const lamports = Math.floor(parseFloat(amount) * 1e9).toString();
        const quote = await getJupiterQuote({
          inputMint: side === "buy" ? SOL_MINT : tokenAddress,
          outputMint: side === "buy" ? tokenAddress : SOL_MINT,
          amount: lamports,
          slippageBps: Math.floor(parseFloat(slippage) * 100),
        });

        const outputAmount =
          side === "buy"
            ? parseFloat(quote.outAmount) / 1e6
            : parseFloat(quote.outAmount) / 1e9;

        setEstimatedOutput(
          `${outputAmount.toLocaleString(undefined, { maximumFractionDigits: 6 })} ${side === "buy" ? tokenSymbol : "SOL"}`,
        );
      } catch {
        setEstimatedOutput(null);
      } finally {
        setQuoteLoading(false);
      }
    };

    const debounce = setTimeout(fetchQuote, 500);
    return () => clearTimeout(debounce);
  }, [amount, side, slippage, tokenAddress, tokenSymbol]);

  return (
    <GlassPanel className="p-4">
      <Tabs
        value={side}
        onValueChange={(v) => setSide(v as "buy" | "sell")}
      >
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="buy">Buy</TabsTrigger>
          <TabsTrigger value="sell">Sell</TabsTrigger>
        </TabsList>

        <TabsContent value={side} className="mt-4 space-y-4">
          <div className="space-y-2">
            <Label htmlFor="amount">
              Amount ({side === "buy" ? "SOL" : tokenSymbol})
            </Label>
            <Input
              id="amount"
              type="number"
              placeholder="0.00"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              min="0"
              step="any"
            />
            <p className="text-xs text-muted-foreground">
              Balance: {authenticated ? "—" : "Connect wallet"}
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="slippage">Slippage (%)</Label>
            <Input
              id="slippage"
              type="number"
              value={slippage}
              onChange={(e) => setSlippage(e.target.value)}
              min="0.1"
              max="50"
              step="0.1"
            />
          </div>

          {estimatedOutput && (
            <div className="rounded-xl bg-white/5 p-3">
              <p className="text-xs text-muted-foreground">Estimated Output</p>
              <p className="text-lg font-semibold">
                {quoteLoading ? "..." : estimatedOutput}
              </p>
            </div>
          )}

          {!authenticated ? (
            <Button className="w-full" onClick={login}>
              Connect Wallet
            </Button>
          ) : (
            <Button className="w-full" disabled variant="secondary">
              <Clock className="mr-2 h-4 w-4" />
              Coming Soon
            </Button>
          )}

          <p className="text-center text-xs text-muted-foreground">
            Swaps powered by Jupiter. Quotes are estimates only.
          </p>
        </TabsContent>
      </Tabs>
    </GlassPanel>
  );
}
