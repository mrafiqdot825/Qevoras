import type { Metadata } from "next";
import { Navbar } from "../../components/Navbar";
import { Footer } from "../../components/Footer";
import { ContactForm } from "../../components/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with the Qevoras team at info@qevoras.com for support, feedback, Qevoras Pro inquiries, or partnerships.",
  alternates: {
    canonical: "https://www.qevoras.com/contact",
  },
  openGraph: {
    title: "Contact Qevoras — info@qevoras.com",
    description:
      "Reach the Qevoras team at info@qevoras.com for support, feedback, Qevoras Pro early access, or partnerships.",
    url: "https://www.qevoras.com/contact",
    type: "website",
  },
};

const contactJsonLd = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  "@id": "https://www.qevoras.com/contact#contactpage",
  url: "https://www.qevoras.com/contact",
  name: "Contact Qevoras",
  description:
    "Official contact page for Qevoras — Free 3D & Vector QR Code Maker.",
  mainEntity: {
    "@type": "Organization",
    name: "Qevoras",
    url: "https://www.qevoras.com/",
    email: "info@qevoras.com",
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      email: "info@qevoras.com",
      availableLanguage: ["English"],
    },
  },
};

export default function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col bg-transparent text-[var(--ink)]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactJsonLd) }}
      />

      <Navbar />

      <main id="main-content" className="flex-1">
        {/* Twilight-Mauve to Sunset-Peach Header Banner */}
        <section
          className="relative pt-32 pb-20 sm:pt-36 sm:pb-24 overflow-hidden"
          style={{
            background:
              "linear-gradient(175deg, #4b3944 0%, #7d5865 36%, #c6867e 72%, #f7d9c6 100%)",
            paddingLeft: "clamp(20px, 9.5vw, 170px)",
            paddingRight: "clamp(20px, 9.5vw, 170px)",
          }}
        >
          <div className="max-w-4xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/80 mb-3">
              Contact Qevoras
            </p>
            <h1 className="font-sans font-bold uppercase tracking-[-0.02em] text-4xl sm:text-6xl lg:text-7xl leading-[0.94] hero-metal-word">
              GET IN TOUCH
            </h1>
            <p className="mt-5 text-base sm:text-lg text-white/90 max-w-xl leading-relaxed">
              Have a question, feature request, or partnership idea? Write to us
              directly at{" "}
              <a
                href="mailto:info@qevoras.com"
                className="font-semibold underline underline-offset-4 text-white hover:text-[#fbe9a8] transition-colors"
              >
                info@qevoras.com
              </a>
              .
            </p>
          </div>
        </section>

        {/* Contact Content */}
        <section
          className="py-12 sm:py-16"
          style={{
            paddingLeft: "clamp(20px, 9.5vw, 170px)",
            paddingRight: "clamp(20px, 9.5vw, 170px)",
          }}
        >
          <ContactForm />
        </section>
      </main>

      <Footer />
    </div>
  );
}
