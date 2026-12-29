import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { CostCalculator } from "@/components/CostCalculator";
import { ServicesCatalog } from "@/components/ServicesCatalog";
import { PortfolioSection } from "@/components/PortfolioSection";
import { HowItWorks } from "@/components/HowItWorks";
import { Testimonials } from "@/components/Testimonials";
import { DocumentationSection } from "@/components/DocumentationSection";
import { FaqAccordion } from "@/components/FaqAccordion";
import { FinalCta } from "@/components/FinalCta";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { getPortfolios, getTestimonials } from "@/lib/supabase";

// ISR: perbarui data dinamis dari Supabase setiap 60 detik tanpa mengorbankan performa
export const revalidate = 60;

export default async function HomePage() {
  const [portfolios, testimonials] = await Promise.all([
    getPortfolios(),
    getTestimonials(),
  ]);

  return (
    <>
      <Header />
      <main id="konten-utama">
        <Hero />
        <CostCalculator />
        <ServicesCatalog />
        <PortfolioSection portfolios={portfolios} />
        <HowItWorks />
        <Testimonials testimonials={testimonials} />
        <DocumentationSection />
        <FaqAccordion />
        <FinalCta />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
