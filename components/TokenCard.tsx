"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { cn, formatCompact, formatPrice } from "@/utils/format";
import type { Token } from "@/types";
import { PriceBadge } from "@/components/PriceBadge";

interface TokenCardProps {
  token: Token;
  variant?: "default" | "compact" | "marquee";
  onClick?: () => void;
  selected?: boolean;
  className?: string;
}

export function TokenCard({
  token,
  variant = "default",
  onClick,
  selected = false,
  className,
}: TokenCardProps) {
  const content = (
    <>
      <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full bg-white/10">
        {token.logoURI ? (
          <Image
            src={token.logoURI}
            alt={token.symbol}
            fill
            className="object-cover"
            sizes="40px"
            unoptimized
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-xs font-bold text-violet-400">
            {token.symbol.slice(0, 2)}
          </div>
        )}
      </div>

      {variant === "marquee" ? (
        <div className="flex items-center gap-3">
          <span className="font-semibold text-white">{token.symbol}</span>
          <span className="text-sm text-muted-foreground">
            {formatPrice(token.price)}
          </span>
          <PriceBadge value={token.priceChange24h} size="sm" />
        </div>
      ) : variant === "compact" ? (
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <span className="truncate font-semibold">{token.symbol}</span>
            <PriceBadge value={token.priceChange24h} size="sm" />
          </div>
          <p className="truncate text-xs text-muted-foreground">{token.name}</p>
          <p className="text-sm font-medium">{formatPrice(token.price)}</p>
        </div>
      ) : (
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="font-semibold">{token.symbol}</h3>
              <p className="truncate text-sm text-muted-foreground">
                {token.name}
              </p>
            </div>
            <PriceBadge value={token.priceChange24h} />
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2 text-sm">
            <div>
              <p className="text-xs text-muted-foreground">Price</p>
              <p className="font-medium">{formatPrice(token.price)}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Volume</p>
              <p className="font-medium">{formatCompact(token.volume24h)}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">MCap</p>
              <p className="font-medium">{formatCompact(token.marketCap)}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );

  const cardClassName = cn(
    "flex items-center gap-3 transition-all duration-300",
    variant === "marquee"
      ? "glass rounded-full px-4 py-2 hover:bg-white/10"
      : "glass gradient-border rounded-2xl p-4 hover:bg-white/[0.08] hover:scale-[1.02] hover:shadow-lg hover:shadow-violet-500/10",
    selected && "ring-2 ring-violet-500/50 bg-white/[0.08]",
    onClick && "cursor-pointer",
    className,
  );

  if (onClick) {
    return (
      <motion.button
        type="button"
        onClick={onClick}
        whileTap={{ scale: 0.98 }}
        className={cn(cardClassName, "text-left w-full")}
      >
        {content}
      </motion.button>
    );
  }

  return (
    <Link href={`/trade/${token.address}`} className={cardClassName}>
      {content}
    </Link>
  );
}
