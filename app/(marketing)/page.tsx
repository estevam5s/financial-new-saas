import { Hero } from "@/components/landing/hero";
import { LogoCloud } from "@/components/landing/logo-cloud";
import { ProblemSection } from "@/components/landing/problem-section";
import { SolutionSection } from "@/components/landing/solution-section";
import { DashboardPreview } from "@/components/landing/dashboard-preview";
import { Features } from "@/components/landing/features";
import { Timeline } from "@/components/landing/timeline";
import { Benefits } from "@/components/landing/benefits";
import { Statistics } from "@/components/landing/statistics";
import { Testimonials } from "@/components/landing/testimonials";
import { FAQ } from "@/components/landing/faq";
import { CTA } from "@/components/landing/cta";
import { PricingSection } from "@/components/landing/pricing-section";

export default function Home() {
  return (
    <div className="bg-white">
      <Hero />
      <LogoCloud />
      <ProblemSection />
      <div id="solucao">
        <SolutionSection />
      </div>
      <DashboardPreview />
      <div id="recursos">
        <Features />
      </div>
      <div id="como-funciona">
        <Timeline />
      </div>
      <Benefits />
      <Statistics />
      <div id="depoimentos">
        <Testimonials />
      </div>
      <div id="precos">
        <PricingSection />
      </div>
      <div id="faq">
        <FAQ />
      </div>
      <CTA />
    </div>
  );
}
