import { Hero } from "@/components/home/Hero";
import { Dashboard, Engines, Faq, FinalCta, Pricing, RiskControls, SafeMode, SetupSteps, Testimonials } from "@/components/home/Sections";

export function HomePage() {
  return (
    <>
      <Hero />
      <Engines />
      <SafeMode />
      <RiskControls />
      <Dashboard />
      <SetupSteps />
      <Pricing />
      <Testimonials />
      <Faq />
      <FinalCta />
    </>
  );
}
