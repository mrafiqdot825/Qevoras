import { QEVORAS_FAQS } from "../data/faqs";

const SITE_URL = "https://www.qevoras.com";
const SITE_HOME = `${SITE_URL}/`;
const LAST_MODIFIED = "2026-12-17";

export const SCHEMA_IDS = {
  website: `${SITE_HOME}#website`,
  organization: `${SITE_HOME}#organization`,
  founder: `${SITE_HOME}#founder`,
  logo: `${SITE_HOME}#logo`,
  primaryImage: `${SITE_HOME}#primaryimage`,
  webpage: `${SITE_HOME}#webpage`,
  webapp: `${SITE_HOME}#webapp`,
  formats: `${SITE_HOME}#formats`,
  howto: `${SITE_HOME}#howto`,
  faq: `${SITE_HOME}#faq`,
  homeBreadcrumbs: `${SITE_HOME}#breadcrumbs`,
  contactPage: `${SITE_URL}/contact#contactpage`,
  contactBreadcrumbs: `${SITE_URL}/contact#breadcrumbs`,
} as const;

/**
 * XSS-safe JSON-LD serializer following Next.js App Router recommendations.
 * Escapes `<` to prevent premature `</script>` tag injection.
 */
export function serializeJsonLd(data: Record<string, unknown>): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

function getFounderNode() {
  return {
    "@type": "Person",
    "@id": SCHEMA_IDS.founder,
    name: "Muhammad Rafiq",
    url: "https://rafiqdev.com/",
    jobTitle: "Founder & Software Engineer",
    sameAs: [
      "https://rafiqdev.com/",
      "https://github.com/mrafiqdot825",
      "https://x.com/mrafiqdot825",
      "https://mrafiq.vercel.app/",
    ],
  };
}

function getOrganizationNode() {
  return {
    "@type": "Organization",
    "@id": SCHEMA_IDS.organization,
    name: "Qevoras",
    alternateName: "Qevoras QR Studio",
    url: SITE_HOME,
    email: "info@qevoras.com",
    description:
      "Creator of Qevoras, a free, 100% offline and on-device 3D & Vector QR Code Maker with infinite SVG export and zero tracking redirects.",
    logo: {
      "@type": "ImageObject",
      "@id": SCHEMA_IDS.logo,
      url: `${SITE_URL}/assets/images/icon.png`,
      contentUrl: `${SITE_URL}/assets/images/icon.png`,
      width: 512,
      height: 512,
      encodingFormat: "image/png",
      caption: "Qevoras App Icon",
    },
    image: { "@id": SCHEMA_IDS.logo },
    founder: { "@id": SCHEMA_IDS.founder },
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "customer support",
        email: "info@qevoras.com",
        url: `${SITE_URL}/contact`,
        availableLanguage: ["English"],
      },
      {
        "@type": "ContactPoint",
        contactType: "technical support",
        email: "info@qevoras.com",
        url: `${SITE_URL}/contact`,
        availableLanguage: ["English"],
      },
    ],
    knowsAbout: [
      {
        "@type": "Thing",
        name: "QR code",
        sameAs: "https://www.wikidata.org/wiki/Q12203",
      },
      {
        "@type": "Thing",
        name: "Scalable Vector Graphics",
        sameAs: "https://www.wikidata.org/wiki/Q2078",
      },
      {
        "@type": "Thing",
        name: "vCard",
        sameAs: "https://www.wikidata.org/wiki/Q1054822",
      },
      {
        "@type": "Thing",
        name: "Privacy by design",
        sameAs: "https://www.wikidata.org/wiki/Q7246050",
      },
    ],
    sameAs: [
      "https://github.com/mrafiqdot825",
      "https://rafiqdev.com/",
      "https://x.com/mrafiqdot825",
    ],
  };
}

function getWebSiteNode() {
  return {
    "@type": "WebSite",
    "@id": SCHEMA_IDS.website,
    url: SITE_HOME,
    name: "Qevoras",
    alternateName: "Qevoras — Free 3D & Vector QR Code Maker",
    description:
      "Artistic 3D & Vector QR Code Maker with 100% on-device privacy, infinite vector SVG export, and zero tracking redirects.",
    inLanguage: "en-US",
    publisher: { "@id": SCHEMA_IDS.organization },
    copyrightHolder: { "@id": SCHEMA_IDS.organization },
    copyrightYear: 2026,
  };
}

/**
 * Full SEO / AEO / SXO interconnected JSON-LD @graph for the Qevoras homepage.
 */
export function getHomeJsonLd(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@graph": [
      getFounderNode(),
      getOrganizationNode(),
      getWebSiteNode(),
      {
        "@type": "ImageObject",
        "@id": SCHEMA_IDS.primaryImage,
        url: `${SITE_URL}/assets/images/qevoras-social-landscape.png`,
        contentUrl: `${SITE_URL}/assets/images/qevoras-social-landscape.png`,
        width: 1200,
        height: 630,
        encodingFormat: "image/png",
        caption:
          "Qevoras — Free 3D & Vector QR Code Maker with Infinite SVG Export",
      },
      {
        "@type": "WebPage",
        "@id": SCHEMA_IDS.webpage,
        url: SITE_HOME,
        name: "Qevoras — Free 3D & Vector QR Code Maker (100% Offline & Private)",
        description:
          "Generate free, scan-tested 3D & vector QR codes with custom shapes, luxury eye styles, and infinite SVG export. 100% private, offline, zero redirects, zero expiry.",
        inLanguage: "en-US",
        datePublished: "2026-10-10",
        dateModified: LAST_MODIFIED,
        isPartOf: { "@id": SCHEMA_IDS.website },
        about: { "@id": SCHEMA_IDS.webapp },
        mainEntity: { "@id": SCHEMA_IDS.webapp },
        primaryImageOfPage: { "@id": SCHEMA_IDS.primaryImage },
        breadcrumb: { "@id": SCHEMA_IDS.homeBreadcrumbs },
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: ["h1", ".h2-editorial", "#faq"],
        },
      },
      {
        "@type": ["WebApplication", "SoftwareApplication"],
        "@id": SCHEMA_IDS.webapp,
        name: "Qevoras",
        alternateName: [
          "Qevoras — Artistic 3D & Vector QR Code Maker",
          "Qevoras Free QR Code Studio",
          "Qevoras Vector QR Generator",
        ],
        url: SITE_HOME,
        mainEntityOfPage: { "@id": SCHEMA_IDS.webpage },
        applicationCategory: "DesignApplication",
        applicationSubCategory: "QR Code Generator & Vector Graphics Tool",
        operatingSystem: "Web, Android, iOS, macOS, Windows, Linux",
        browserRequirements:
          "Requires JavaScript and HTML5. Works 100% offline in airplane mode.",
        permissions:
          "No account, login, or cloud network permissions required (100% on-device).",
        softwareVersion: "3.0",
        datePublished: "2026-10-10",
        dateModified: LAST_MODIFIED,
        inLanguage: "en-US",
        isAccessibleForFree: true,
        countriesSupported: "Worldwide",
        description:
          "Artistic 3D & Vector QR Code Maker with 100% on-device privacy. Generate permanent, ISO/IEC 18004 static QR codes with custom module shapes, luxury eye geometries, curated editorial palettes, and infinite vector SVG or 2048px PNG export.",
        keywords:
          "free QR code generator, vector QR code SVG, 3D QR code maker, offline QR generator, private QR code maker, static QR code, Wi-Fi QR, vCard QR, print ready QR code",
        audience: {
          "@type": "Audience",
          audienceType:
            "Designers, Businesses, Developers, Marketers, Creators, Event Organizers",
        },
        author: { "@id": SCHEMA_IDS.founder },
        creator: { "@id": SCHEMA_IDS.founder },
        provider: { "@id": SCHEMA_IDS.organization },
        publisher: { "@id": SCHEMA_IDS.organization },
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
          availability: "https://schema.org/InStock",
          description:
            "100% free unlimited static QR code generation and SVG/PNG exports with full personal and commercial rights.",
          url: `${SITE_HOME}#studio`,
        },
        featureList: [
          "100% On-Device Offline Privacy (Zero Telemetry, Zero Cloud Redirects)",
          "Permanent Static ISO/IEC 18004 QR Codes that Never Expire",
          "Infinite-Resolution Vector SVG Export for Print, Packaging & Billboards",
          "High-Resolution 2048px PNG Export for Digital Displays",
          "Custom Module Shapes (Rounded, Dots, Square) & Luxury Eye Geometries",
          "Center Logo Badge Support with Level-H (30%) Error Correction",
          "Curated Scan-Tested Editorial Color Palettes & Custom Hex Inputs",
          "URLs, Wi-Fi Quick-Connect, Digital vCard 3.0, Email, SMS, Phone & Plain Text",
          "Full Personal and Commercial Usage Rights with Zero Attribution Required",
        ],
        about: [
          {
            "@type": "Thing",
            name: "QR code",
            sameAs: "https://www.wikidata.org/wiki/Q12203",
          },
          {
            "@type": "Thing",
            name: "Scalable Vector Graphics",
            sameAs: "https://www.wikidata.org/wiki/Q2078",
          },
          {
            "@type": "Thing",
            name: "vCard",
            sameAs: "https://www.wikidata.org/wiki/Q1054822",
          },
        ],
        image: [
          { "@id": SCHEMA_IDS.primaryImage },
          {
            "@type": "ImageObject",
            url: `${SITE_URL}/assets/images/qevoras-social-launch-poster.png`,
            contentUrl: `${SITE_URL}/assets/images/qevoras-social-launch-poster.png`,
            encodingFormat: "image/png",
            caption: "Qevoras 3D & Vector QR Studio Social Showcase",
          },
        ],
        screenshot: [
          {
            "@type": "ImageObject",
            url: `${SITE_URL}/screenshots/01-home.png`,
            caption: "Qevoras Home Overview",
          },
          {
            "@type": "ImageObject",
            url: `${SITE_URL}/screenshots/02-studio.png`,
            caption: "Qevoras Live Interactive QR Studio",
          },
          {
            "@type": "ImageObject",
            url: `${SITE_URL}/screenshots/03-customize.png`,
            caption: "Custom QR Shapes, Eyes & Editorial Palettes",
          },
          {
            "@type": "ImageObject",
            url: `${SITE_URL}/screenshots/04-explore.png`,
            caption: "Curated Designer QR Templates Gallery",
          },
          {
            "@type": "ImageObject",
            url: `${SITE_URL}/screenshots/05-settings.png`,
            caption: "Offline Privacy & Export Settings",
          },
        ],
        potentialAction: {
          "@type": "CreateAction",
          name: "Generate a Custom Vector QR Code",
          target: {
            "@type": "EntryPoint",
            urlTemplate: `${SITE_HOME}#studio`,
            actionPlatform: [
              "http://schema.org/DesktopWebPlatform",
              "http://schema.org/MobileWebPlatform",
            ],
          },
          result: {
            "@type": "DigitalDocument",
            name: "Custom Static QR Code (Vector SVG or 2048px PNG)",
          },
        },
      },
      {
        "@type": "ItemList",
        "@id": SCHEMA_IDS.formats,
        name: "Supported Static QR Code Formats in Qevoras",
        description:
          "ISO/IEC 18004 compliant static QR code payload types generated 100% locally on-device.",
        numberOfItems: 7,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Website URLs",
            description:
              "Direct permanent HTTP/HTTPS links with zero tracking redirects and zero expiration.",
            url: `${SITE_HOME}#studio`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Wi-Fi Network Quick-Connect",
            description:
              "WPA, WPA2, WEP, and open Wi-Fi credentials encoded strictly offline on-device.",
            url: `${SITE_HOME}#studio`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "Digital vCard 3.0 Contacts",
            description:
              "Executive business cards saving name, role, phone, email, and website in one scan.",
            url: `${SITE_HOME}#studio`,
          },
          {
            "@type": "ListItem",
            position: 4,
            name: "Email Messages (mailto:)",
            description:
              "Pre-filled recipient address, subject line, and message body.",
            url: `${SITE_HOME}#studio`,
          },
          {
            "@type": "ListItem",
            position: 5,
            name: "Direct Phone Dialer (tel:)",
            description: "One-scan instant phone call trigger.",
            url: `${SITE_HOME}#studio`,
          },
          {
            "@type": "ListItem",
            position: 6,
            name: "SMS Text Messages",
            description: "Pre-addressed SMS text message triggers.",
            url: `${SITE_HOME}#studio`,
          },
          {
            "@type": "ListItem",
            position: 7,
            name: "Plain Text & Event Passes",
            description:
              "Arbitrary UTF-8 text, notes, tickets, and offline verification strings.",
            url: `${SITE_HOME}#studio`,
          },
        ],
      },
      {
        "@type": "HowTo",
        "@id": SCHEMA_IDS.howto,
        name: "How to Create a Custom Vector QR Code with Qevoras",
        description:
          "Step-by-step guide to generating, styling, and exporting a permanent, custom-branded QR code in infinite vector SVG or 2048px PNG format for free.",
        totalTime: "PT1M",
        estimatedCost: {
          "@type": "MonetaryAmount",
          currency: "USD",
          value: "0",
        },
        tool: [
          {
            "@type": "HowToTool",
            name: "Qevoras Interactive Web Studio",
          },
        ],
        supply: [
          {
            "@type": "HowToSupply",
            name: "Destination URL, Wi-Fi credentials, vCard details, or text payload",
          },
        ],
        step: [
          {
            "@type": "HowToStep",
            position: 1,
            name: "Select QR Payload Type",
            text: "Choose your QR code format: Website URL, Wi-Fi Quick-Connect, vCard Contact, Email, Phone, SMS, or Plain Text.",
            url: `${SITE_HOME}#studio`,
          },
          {
            "@type": "HowToStep",
            position: 2,
            name: "Enter Payload Data",
            text: "Fill in your link, Wi-Fi credentials, or contact details. The interactive studio preview updates in real time on your device.",
            url: `${SITE_HOME}#studio`,
          },
          {
            "@type": "HowToStep",
            position: 3,
            name: "Customize Shapes & Color Theme",
            text: "Choose module shape geometry (rounded, dots, square), corner eye styles, an optional center logo badge, and a curated high-contrast editorial color palette or custom hex.",
            url: `${SITE_HOME}#studio`,
          },
          {
            "@type": "HowToStep",
            position: 4,
            name: "Export Vector SVG or High-Res PNG",
            text: "Click 'Download Infinite Vector (SVG)' for print-ready vector graphics or 'Download High-Res 2048px (PNG)' for digital screens.",
            url: `${SITE_HOME}#studio`,
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": SCHEMA_IDS.faq,
        url: `${SITE_HOME}#faq`,
        isPartOf: { "@id": SCHEMA_IDS.webpage },
        mainEntity: QEVORAS_FAQS.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.a,
          },
        })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": SCHEMA_IDS.homeBreadcrumbs,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE_HOME,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Qevoras Studio",
            item: `${SITE_HOME}#studio`,
          },
        ],
      },
    ],
  };
}

/**
 * Interconnected JSON-LD @graph for the Qevoras /contact page.
 */
export function getContactJsonLd(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@graph": [
      getFounderNode(),
      getOrganizationNode(),
      getWebSiteNode(),
      {
        "@type": "ContactPage",
        "@id": SCHEMA_IDS.contactPage,
        url: `${SITE_URL}/contact`,
        name: "Contact Qevoras",
        description:
          "Official contact page for Qevoras — reach info@qevoras.com for support, feedback, Qevoras Pro early access, or partnerships.",
        inLanguage: "en-US",
        dateModified: LAST_MODIFIED,
        isPartOf: { "@id": SCHEMA_IDS.website },
        mainEntity: { "@id": SCHEMA_IDS.organization },
        breadcrumb: { "@id": SCHEMA_IDS.contactBreadcrumbs },
      },
      {
        "@type": "BreadcrumbList",
        "@id": SCHEMA_IDS.contactBreadcrumbs,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE_HOME,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Contact Us",
            item: `${SITE_URL}/contact`,
          },
        ],
      },
    ],
  };
}
