"use client";

import { motion } from "framer-motion";
import { Bolt, Shield, TrendingUp, Wallet } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { GlassPanel } from "@/components/GlassPanel";

const features = [
  {
    icon: Bolt,
    title: "Lightning Fast",
    description:
      "Execute swaps in under a second with optimized Solana routing and minimal latency.",
    gradient: "from-yellow-500 to-orange-500",
  },
  {
    icon: TrendingUp,
    title: "Solana Native",
    description:
      "Built from the ground up for Solana. Access every token, every pool, every opportunity.",
    gradient: "from-violet-500 to-purple-500",
  },
  {
    icon: Shield,
    title: "Secure Wallet",
    description:
      "Non-custodial by design. Your keys, your crypto. Enterprise-grade security built in.",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    icon: Wallet,
    title: "Real-Time Trading",
    description:
      "Live charts, instant price feeds, and real-time trade data. Never miss a move.",
    gradient: "from-emerald-500 to-green-500",
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Why ChadWallet"
          subtitle="Everything you need to dominate Solana trading"
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -4, scale: 1.02 }}
            >
              <GlassPanel className="group h-full p-6 transition-all duration-300 hover:shadow-lg hover:shadow-violet-500/10 gradient-border">
                <div
                  className={`mb-4 inline-flex rounded-xl bg-gradient-to-br ${feature.gradient} p-3 shadow-lg`}
                >
                  <feature.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold">{feature.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </GlassPanel>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
