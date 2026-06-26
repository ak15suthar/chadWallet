"use client";

import { useEffect, useRef } from "react";
import { GlassPanel } from "@/components/GlassPanel";
import { ChartSkeleton } from "@/components/LoadingSkeleton";

interface TradingViewChartProps {
  symbol: string;
  tokenAddress: string;
}

declare global {
  interface Window {
    TradingView?: {
      widget: new (config: Record<string, unknown>) => void;
    };
  }
}

export function TradingViewChart({ symbol, tokenAddress }: TradingViewChartProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const scriptLoaded = useRef(false);

  useEffect(() => {
    if (!containerRef.current) return;

    const loadChart = () => {
      if (!containerRef.current || !window.TradingView) return;

      containerRef.current.innerHTML = "";

      new window.TradingView.widget({
        autosize: true,
        symbol: `BINANCE:${symbol.toUpperCase()}USDT`,
        interval: "15",
        timezone: "Etc/UTC",
        theme: "dark",
        style: "1",
        locale: "en",
        toolbar_bg: "#0a0014",
        enable_publishing: false,
        hide_top_toolbar: false,
        hide_legend: false,
        save_image: false,
        container_id: containerRef.current.id,
        backgroundColor: "rgba(3, 0, 20, 0.95)",
        gridColor: "rgba(255, 255, 255, 0.06)",
        overrides: {
          "paneProperties.background": "#030014",
          "paneProperties.backgroundType": "solid",
        },
      });
    };

    if (window.TradingView) {
      loadChart();
      return;
    }

    if (scriptLoaded.current) return;
    scriptLoaded.current = true;

    const script = document.createElement("script");
    script.src = "https://s3.tradingview.com/tv.js";
    script.async = true;
    script.onload = loadChart;
    document.head.appendChild(script);

    return () => {
      if (containerRef.current) {
        containerRef.current.innerHTML = "";
      }
    };
  }, [symbol, tokenAddress]);

  return (
    <GlassPanel className="overflow-hidden p-1">
      <div
        id={`tradingview_${tokenAddress.slice(0, 8)}`}
        ref={containerRef}
        className="h-[400px] w-full lg:h-[500px]"
      >
        <ChartSkeleton />
      </div>
    </GlassPanel>
  );
}
