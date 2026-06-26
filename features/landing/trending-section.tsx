"use client";

import { motion } from "framer-motion";
import { AlertCircle } from "lucide-react";
import { useTrendingTokens } from "@/hooks/use-birdeye";
import { SectionHeading } from "@/components/SectionHeading";
import { TokenCard } from "@/components/TokenCard";
import { TokenCardSkeleton } from "@/components/LoadingSkeleton";
import { Button } from "@/components/ui/button";

export function TrendingSection() {
  const { data: tokens, isLoading, isError, refetch } = useTrendingTokens(12);

  return (
    <section id="trending" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Trending Tokens"
          subtitle="Real-time trending Solana tokens powered by BirdEye"
        />

        {isLoading && (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <TokenCardSkeleton key={i} />
            ))}
          </div>
        )}

        {isError && (
          <div className="flex flex-col items-center justify-center gap-4 py-16 text-center">
            <AlertCircle className="h-12 w-12 text-red-400" />
            <p className="text-muted-foreground">
              Failed to load trending tokens. Check your BirdEye API key.
            </p>
            <Button variant="secondary" onClick={() => refetch()}>
              Try Again
            </Button>
          </div>
        )}

        {tokens && tokens.length === 0 && (
          <div className="py-16 text-center text-muted-foreground">
            No trending tokens found.
          </div>
        )}

        {tokens && tokens.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          >
            {tokens.map((token, index) => (
              <motion.div
                key={token.address}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <TokenCard token={token} />
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
}
