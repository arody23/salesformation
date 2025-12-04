import { HeroSection } from "@/components/HeroSection";
import { LearningSection } from "@/components/LearningSection";
import { PricingSection } from "@/components/PricingSection";
import { Testimonials } from "@/components/Testimonials";
import { SupportedPayments } from "@/components/SupportedPayments";
import { FAQSection } from "@/components/FAQSection";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <main className="min-h-screen bg-background">
      <HeroSection />
      <LearningSection />
      <Testimonials />
      <PricingSection />
      <SupportedPayments />
      <FAQSection />
      <Footer />
    </main>
  );
};

export default Index;
