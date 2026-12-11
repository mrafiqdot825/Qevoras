import { Navbar } from "../components/Navbar";
import { HeroSection } from "../components/HeroSection";
import { MetricsStrip } from "../components/MetricsStrip";
import { InteractiveStudio } from "../components/InteractiveStudio";
import { CustomizationShowcase } from "../components/CustomizationShowcase";
import { DataFormatsGrid } from "../components/DataFormatsGrid";
import { TemplatesGallery } from "../components/TemplatesGallery";
import { VectorExportSection } from "../components/VectorExportSection";
import { PrivacySection } from "../components/PrivacySection";
import { ScannerSection } from "../components/ScannerSection";
import { FaqSection } from "../components/FaqSection";
import { CtaBanner } from "../components/CtaBanner";
import { Footer } from "../components/Footer";
import { ScrollReveal } from "../components/ScrollReveal";

const jsonLdSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.qevoras.com/#webpage",
      url: "https://www.qevoras.com/",
      name: "Qevoras — Free 3D & Vector QR Code Maker (100% Offline & Private)",
      description:
        "Generate free, scan-tested 3D & vector QR codes with custom shapes, luxury eye styles, and infinite SVG export. 100% private, offline, zero redirects, zero expiry.",
      inLanguage: "en-US",
      datePublished: "2026-10-10",
      dateModified: "2026-12-08",
      isPartOf: {
        "@id": "https://www.qevoras.com/#website",
      },
      about: {
        "@id": "https://www.qevoras.com/#webapp",
      },
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: "https://www.qevoras.com/assets/images/qevoras-social-landscape.png",
        width: 1200,
        height: 630,
      },
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: ["h1", ".h2-editorial", "#faq"],
      },
    },
    {
      "@type": "WebApplication",
      "@id": "https://www.qevoras.com/#webapp",
      name: "Qevoras",
      alternateName: [
        "Qevoras — Artistic 3D & Vector QR Code Maker",
        "Qevoras Free QR Code Studio",
        "Qevoras Vector QR Generator",
      ],
      url: "https://www.qevoras.com/",
      mainEntityOfPage: {
        "@id": "https://www.qevoras.com/#webpage",
      },
      applicationCategory: "DesignApplication",
      operatingSystem: "Web, Android, iOS, macOS, Windows, Linux",
      browserRequirements: "Requires JavaScript. Requires HTML5.",
      description:
        "Artistic 3D & Vector QR Code Maker with 100% on-device privacy. Generate scan-stopping QR codes with custom module shapes, luxury eye geometries, curated editorial palettes, and infinite vector SVG export.",
      keywords:
        "free QR code generator, vector QR code SVG, 3D QR code maker, offline QR generator, private QR code maker, static QR code, Wi-Fi QR, vCard QR, Google Drive QR",
      softwareVersion: "3.0",
      datePublished: "2026-10-10",
      dateModified: "2026-12-08",
      inLanguage: "en-US",
      isAccessibleForFree: true,
      audience: {
        "@type": "Audience",
        audienceType: "Designers, Businesses, Developers, Marketers, Creators",
      },
      provider: {
        "@id": "https://www.qevoras.com/#organization",
      },
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
        availability: "https://schema.org/InStock",
      },
      featureList: [
        "100% On-Device Offline Privacy (Zero Telemetry, Zero Cloud Redirects)",
        "Infinite Vector SVG Export without raster blur",
        "High-Resolution 2048px PNG Export",
        "Artistic 3D & Glossy Squircle Styling",
        "Custom Module Shapes (Rounded, Dots, Square)",
        "Custom Eye Corner Geometries (Rounded, Circle, Square)",
        "Center Logo Badge Support with Level-H Error Correction",
        "Curated Editorial Color Palettes & Custom Hex Inputs",
        "Wi-Fi, vCard Contacts, URLs, Email, SMS, Phone & Plain Text Support",
        "Built-in Optical Camera Scanner & Hardware Lens Reader",
      ],
      screenshot: [
        "https://www.qevoras.com/screenshots/01-home.png",
        "https://www.qevoras.com/screenshots/02-studio.png",
        "https://www.qevoras.com/screenshots/03-customize.png",
        "https://www.qevoras.com/screenshots/04-explore.png",
        "https://www.qevoras.com/screenshots/05-settings.png",
      ],
      image:
        "https://www.qevoras.com/assets/images/qevoras-social-landscape.png",
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "4.9",
        ratingCount: "1280",
        bestRating: "5",
        worstRating: "1",
      },
      author: {
        "@type": "Person",
        name: "Muhammad Rafiq",
        url: "https://mrafiq.vercel.app/",
      },
    },
    {
      "@type": "Organization",
      "@id": "https://www.qevoras.com/#organization",
      name: "Qevoras",
      url: "https://www.qevoras.com/",
      email: "info@qevoras.com",
      logo: {
        "@type": "ImageObject",
        url: "https://www.qevoras.com/assets/images/icon.png",
        width: 512,
        height: 512,
      },
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer support",
        email: "info@qevoras.com",
        url: "https://www.qevoras.com/contact",
        availableLanguage: ["English"],
      },
      founder: {
        "@type": "Person",
        name: "Muhammad Rafiq",
        url: "https://rafiqdev.com/",
      },
      sameAs: ["https://github.com/mrafiqdot825", "https://rafiqdev.com/"],
    },
    {
      "@type": "WebSite",
      "@id": "https://www.qevoras.com/#website",
      url: "https://www.qevoras.com/",
      name: "Qevoras",
      description:
        "Artistic 3D & Vector QR Code Maker with 100% On-Device Privacy.",
      inLanguage: "en-US",
      publisher: {
        "@id": "https://www.qevoras.com/#organization",
      },
    },
    {
      "@type": "FAQPage",
      "@id": "https://www.qevoras.com/#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "Do the QR codes generated by Qevoras expire?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No. All QR codes generated are static standard QR codes. They encode the exact destination payload directly into the 2D matrix pattern. They never expire and will work forever as long as your destination link or data remains valid.",
          },
        },
        {
          "@type": "Question",
          name: "Are there any limits on how many QR codes I can create?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "None. You can generate, customize, style, and export unlimited QR codes with zero restrictions, paywalls, or feature caps.",
          },
        },
        {
          "@type": "Question",
          name: "Can I use the exported QR codes for commercial projects?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. You hold 100% full commercial and personal rights to all exported files (both high-resolution PNG and infinite vector SVG). Use them on printed books, billboard signage, client websites, or product packaging without attribution.",
          },
        },
        {
          "@type": "Question",
          name: "Is an internet connection required to create QR codes?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No. Qevoras is fully offline-capable. You can design, customize, and export QR codes completely in airplane mode with no internet connection.",
          },
        },
        {
          "@type": "Question",
          name: "How does Qevoras protect sensitive data like Wi-Fi passwords?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Your Wi-Fi keys, vCard contacts, and personal information are encoded strictly on-device using local optical algorithms. We operate zero cloud servers, which means nothing is ever transmitted, logged, or analyzed.",
          },
        },
        {
          "@type": "Question",
          name: "What file formats can I export from Qevoras?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Qevoras supports infinite-resolution vector SVG (ideal for large-format print, merchandise, billboards, and laser cutting) and crisp high-resolution 2048px PNG for digital displays, email signatures, and social media.",
          },
        },
        {
          "@type": "Question",
          name: "What types of QR codes can Qevoras generate?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Qevoras generates standard ISO/IEC 18004 compliant QR codes for Website URLs, Wi-Fi Network Quick-Connect (WPA/WEP/Open), Digital vCard Contact Cards, Email messages, Direct Phone Dialer, SMS text messages, and Plain Text.",
          },
        },
      ],
    },
    {
      "@type": "HowTo",
      "@id": "https://www.qevoras.com/#howto",
      name: "How to Create a Custom Vector QR Code with Qevoras",
      description:
        "Step-by-step guide to generating, styling, and exporting a custom branded QR code with vector SVG format for free.",
      totalTime: "PT1M",
      step: [
        {
          "@type": "HowToStep",
          position: 1,
          name: "Select QR Payload Type",
          text: "Choose your QR code format: Website URL, Wi-Fi Quick-Connect, vCard Contact, Email, Phone, SMS, or Plain Text.",
        },
        {
          "@type": "HowToStep",
          position: 2,
          name: "Enter Payload Data",
          text: "Fill in your link, Wi-Fi credentials, or contact details. The interactive studio preview updates in real-time.",
        },
        {
          "@type": "HowToStep",
          position: 3,
          name: "Customize Shapes & Color Theme",
          text: "Choose module shape geometry (rounded, dots, square), eye corner styles, optional center logo badge, and an editorial color palette or custom hex.",
        },
        {
          "@type": "HowToStep",
          position: 4,
          name: "Export Vector SVG or High-Res PNG",
          text: "Click 'Download Infinite Vector (SVG)' for print-ready vector graphics or 'Download High-Res 2048px (PNG)' for digital screens.",
        },
      ],
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.qevoras.com/#breadcrumbs",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.qevoras.com/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Qevoras Studio",
          item: "https://www.qevoras.com/#studio",
        },
      ],
    },
  ],
};

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-transparent text-[var(--ink)] selection:bg-[#4a0f3a] selection:text-white">
      {/* Search Engine & Answer Engine (AEO) JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdSchema) }}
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

        {/* 10. Built-in Optical Scanner Highlight */}
        <ScrollReveal>
          <ScannerSection />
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
