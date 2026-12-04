import { Navbar } from "@/components/navbar";
import { HeroSection } from "@/components/sections/hero-section";
import { TrustedBySection } from "@/components/sections/trusted-by";
import { AboutSection } from "@/components/sections/about-section";
import { FeaturesAndServicesSection } from "@/components/sections/features-services";
import { InteractiveShowcaseSection } from "@/components/sections/interactive-showcase";
import { WhyStatsPortfolioSection } from "@/components/sections/why-stats-portfolio";
import { TestimonialsAndPricingSection } from "@/components/sections/testimonials-pricing";
import { FaqAndCtaSection } from "@/components/sections/faq-cta";
import { Footer } from "@/components/footer";

export default function HomePage() {
  return (
    <div className="relative flex min-h-screen flex-col bg-background text-foreground">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <TrustedBySection />
        <AboutSection />
        <FeaturesAndServicesSection />
        <InteractiveShowcaseSection />
        <WhyStatsPortfolioSection />
        <TestimonialsAndPricingSection />
        <FaqAndCtaSection />
      </main>
      <Footer />
    </div>
  );
}
