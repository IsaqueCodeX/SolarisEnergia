import SolarisHeader from "@/components/SolarisHeader";
import HeroSection from "@/components/HeroSection";
import BenefitsSection from "@/components/BenefitsSection";
import StatsSection from "@/components/StatsSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import CalculatorSection from "@/components/CalculatorSection";
import PortfolioSection from "@/components/PortfolioSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import FaqSection from "@/components/FaqSection";
import SolarisFooter from "@/components/SolarisFooter";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <SolarisHeader />
      <main>
        <HeroSection />
        <BenefitsSection />
        <StatsSection />
        <HowItWorksSection />
        <CalculatorSection />
        <PortfolioSection />
        <TestimonialsSection />
        <FaqSection />
      </main>
      <SolarisFooter />
    </div>
  );
};

export default Index;
