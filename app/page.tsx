import { Navbar } from "@/features/landing/navbar";
import { HeroSection } from "@/features/landing/hero-section";
import { TokenMarquee } from "@/features/landing/token-marquee";
import { TrendingSection } from "@/features/landing/trending-section";
import { FeaturesSection } from "@/features/landing/features-section";
import { DownloadSection } from "@/features/landing/download-section";
import { Footer } from "@/features/landing/footer";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <TokenMarquee />
      <HeroSection />
      <TrendingSection />
      <FeaturesSection />
      <DownloadSection />
      <Footer />
    </>
  );
}
