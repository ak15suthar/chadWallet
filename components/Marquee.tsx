"use client";

import { cn } from "@/utils/format";
import type { Token } from "@/types";
import { TokenCard } from "@/components/TokenCard";

interface MarqueeProps {
  tokens: Token[];
  direction?: "left" | "right";
  className?: string;
}

export function Marquee({
  tokens,
  direction = "left",
  className,
}: MarqueeProps) {
  if (tokens.length === 0) return null;

  const duplicated = [...tokens, ...tokens];

  return (
    <div
      className={cn(
        "relative overflow-hidden border-y border-white/5 bg-black/20 py-3",
        className,
      )}
    >
      <div
        className={cn(
          "flex w-max gap-4 animate-marquee",
          direction === "right" && "[animation-direction:reverse]",
        )}
      >
        {duplicated.map((token, index) => (
          <TokenCard
            key={`${token.address}-${index}`}
            token={token}
            variant="marquee"
          />
        ))}
      </div>
    </div>
  );
}
