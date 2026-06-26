"use client";

import { Marquee } from "@/components/Marquee";
import { useTrendingTokens } from "@/hooks/use-birdeye";

export function TokenMarquee() {
  const { data: tokens } = useTrendingTokens(20);

  if (!tokens || tokens.length === 0) return null;

  return (
    <>
      <Marquee tokens={tokens} direction="left" />
      <Marquee tokens={[...tokens].reverse()} direction="right" />
    </>
  );
}
