import { Navbar } from "../components/Navbar";
import { HeroSection } from "../components/HeroSection";
import { MetricsStrip } from "../components/MetricsStrip";
import { InteractiveStudio } from "../components/InteractiveStudio";
import { CustomizationShowcase } from "../components/CustomizationShowcase";
import { DataFormatsGrid } from "../components/DataFormatsGrid";
import { TemplatesGallery } from "../components/TemplatesGallery";
import { VectorExportSection } from "../components/VectorExportSection";
import { PrivacySection } from "../components/PrivacySection";
import { FaqSection } from "../components/FaqSection";
import { CtaBanner } from "../components/CtaBanner";
import { Footer } from "../components/Footer";
import { ScrollReveal } from "../components/ScrollReveal";
import { getHomeJsonLd, serializeJsonLd } from "../utils/jsonld";

const homeJsonLd = getHomeJsonLd();

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-transparent text-[var(--ink)] selection:bg-[#4a0f3a] selection:text-white">
      {/* Search Engine, Answer Engine (AEO) & SXO JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(homeJsonLd) }}
      />

      {/* 1. Sticky Navigation Bar */}
      <Navbar />

      <main id="main-content" className="flex-1">
        {/* 2. Hero Section */}
        <HeroSection />

        {/* 3. Social Proof & Metrics Strip */}
        <ScrollReveal>
          <MetricsStrip />
        </ScrollReveal>

        {/* 4. Supported Data Formats & Feature Tiles Grid */}
        <ScrollReveal>
          <DataFormatsGrid />
        </ScrollReveal>

        {/* 5. Visual Customization Showcase */}
        <ScrollReveal>
          <CustomizationShowcase />
        </ScrollReveal>

        {/* 6. Live Interactive Studio Demo Playground */}
        <ScrollReveal>
          <InteractiveStudio />
        </ScrollReveal>

        {/* 7. Curated Designer Templates Gallery */}
        <ScrollReveal>
          <TemplatesGallery />
        </ScrollReveal>

        {/* 8. Vector Export & Print Quality Section */}
        <ScrollReveal>
          <VectorExportSection />
        </ScrollReveal>

        {/* 9. Privacy & Offline Safety Guarantee */}
        <ScrollReveal>
          <PrivacySection />
        </ScrollReveal>

        {/* 11. Frequently Asked Questions (FAQ) */}
        <ScrollReveal>
          <FaqSection />
        </ScrollReveal>

        {/* 12. Final CTA Banner */}
        <ScrollReveal>
          <CtaBanner />
        </ScrollReveal>
      </main>

      {/* 13. Footer */}
      <Footer />
    </div>
  );
}
