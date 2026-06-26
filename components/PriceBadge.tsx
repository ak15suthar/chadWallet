"use client";

import { cn, formatPercent, isPositiveChange } from "@/utils/format";
import { TrendingDown, TrendingUp } from "lucide-react";

interface PriceBadgeProps {
  value: number;
  className?: string;
  size?: "sm" | "md";
}

export function PriceBadge({ value, className, size = "md" }: PriceBadgeProps) {
  const positive = isPositiveChange(value);

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full font-medium",
        size === "sm" ? "px-2 py-0.5 text-xs" : "px-2.5 py-1 text-sm",
        positive
          ? "bg-emerald-500/15 text-emerald-400"
          : "bg-red-500/15 text-red-400",
        className,
      )}
    >
      {positive ? (
        <TrendingUp className={size === "sm" ? "h-3 w-3" : "h-3.5 w-3.5"} />
      ) : (
        <TrendingDown className={size === "sm" ? "h-3 w-3" : "h-3.5 w-3.5"} />
      )}
      {formatPercent(value)}
    </span>
  );
}
