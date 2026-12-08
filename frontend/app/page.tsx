import { site } from "@/lib/site";
import { HeroSection } from "@/components/hero-section";
import { ShipmentTracker } from "@/components/shipment-tracker";
import { ServicesSection } from "@/components/services-section";
import { StatsSection } from "@/components/stats-section";
import { VendorPortalSection } from "@/components/vendor-portal-section";
import { CoverageSection } from "@/components/coverage-section";
import { NewsSection } from "@/components/news-section";
import { FAQSection } from "@/components/faq-section";

// Self-canonical home page — title, canonical, OG and Twitter via @lacspace/seo.
export const metadata = site.meta({ title: "Aarambha Courier — We Deliver Trust", path: "/" });

export default function Home() {
  return (
    <main>
      <HeroSection />
      <ShipmentTracker />
      <ServicesSection />
      <StatsSection />
      <VendorPortalSection />
      <CoverageSection />
      <NewsSection />
      <FAQSection />
    </main>
  );
}
