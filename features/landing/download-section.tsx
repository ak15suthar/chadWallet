"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Apple, Play } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { Button } from "@/components/ui/button";

export function DownloadSection() {
  return (
    <section id="download" className="relative overflow-hidden py-24 sm:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-violet-950/20 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Take ChadWallet Everywhere"
          subtitle="Trade on the go with our premium mobile experience"
        />

        <div className="flex flex-col items-center gap-12 lg:flex-row lg:justify-between">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col items-center gap-6 lg:items-start"
          >
            <div className="flex flex-col gap-4 sm:flex-row">
              <Button size="lg" variant="secondary" className="gap-3 px-6">
                <Apple className="h-6 w-6" />
                <div className="text-left">
                  <p className="text-xs text-muted-foreground">Download on the</p>
                  <p className="text-sm font-semibold">App Store</p>
                </div>
              </Button>
              <Button size="lg" variant="secondary" className="gap-3 px-6">
                <Play className="h-6 w-6" />
                <div className="text-left">
                  <p className="text-xs text-muted-foreground">Get it on</p>
                  <p className="text-sm font-semibold">Google Play</p>
                </div>
              </Button>
            </div>
            <p className="max-w-md text-center text-sm text-muted-foreground lg:text-left">
              Coming soon to iOS and Android. Join the waitlist and be the first
              to experience mobile trading at Chad speed.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative mx-auto h-[500px] w-[250px]">
              <div className="absolute inset-0 rounded-[3rem] border-4 border-white/10 bg-gradient-to-b from-violet-950/50 to-black/80 shadow-2xl shadow-violet-500/20 backdrop-blur-xl">
                <div className="absolute left-1/2 top-3 h-6 w-24 -translate-x-1/2 rounded-full bg-black/60" />
                <div className="absolute inset-4 top-10 overflow-hidden rounded-[2rem]">
                  <Image
                    src="/mockups/portfolio.png"
                    alt="ChadWallet App"
                    fill
                    className="object-cover object-top"
                    sizes="250px"
                  />
                </div>
              </div>
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -right-16 top-20 hidden h-[420px] w-[200px] lg:block"
              >
                <div className="h-full w-full rounded-[2.5rem] border-4 border-white/10 bg-gradient-to-b from-blue-950/50 to-black/80 shadow-xl opacity-60">
                  <div className="absolute inset-3 top-8 overflow-hidden rounded-[1.8rem]">
                    <Image
                      src="/mockups/token.png"
                      alt="ChadWallet Token View"
                      fill
                      className="object-cover object-top"
                      sizes="200px"
                    />
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
