import type { Metadata, Viewport } from "next";
import { Urbanist, Gilda_Display } from "next/font/google";
import Script from "next/script";
import { GlassTransitionProvider } from "../components/GlassTransitionProvider";
import { FlashlightProvider } from "../components/FlashlightProvider";
import { PondRippleOverlay } from "../components/PondRippleOverlay";
import { CustomCursor } from "../components/CustomCursor";
import { PremiumToastProvider } from "../components/PremiumToastProvider";
import "./globals.css";

const urbanist = Urbanist({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-urbanist",
  display: "swap",
});

const gildaDisplay = Gilda_Display({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-gilda",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#f7d9c6",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://www.qevoras.com"),
  title: {
    default:
      "Qevoras — Free 3D & Vector QR Code Maker (100% Offline & Private)",
    template: "%s | Qevoras",
  },
  description:
    "Generate free, scan-tested 3D & vector QR codes with custom shapes, luxury eye styles, and infinite SVG export. 100% private, offline, zero redirects, zero expiry.",
  referrer: "origin-when-cross-origin",
  keywords: [
    "free QR code generator",
    "vector QR code SVG",
    "custom QR code maker",
    "3D QR codes",
    "offline QR generator",
    "private QR code maker",
    "Wi-Fi QR code generator",
    "vCard QR code",
    "SVG QR code export",
    "Qevoras",
    "scan QR code online",
    "no subscription QR generator",
    "static QR code maker",
    "print ready QR code",
  ],
  authors: [{ name: "Muhammad Rafiq", url: "https://rafiqdev.com/" }],
  creator: "Muhammad Rafiq",
  publisher: "Qevoras",
  applicationName: "Qevoras",
  category: "Design & Developer Tools",
  alternates: {
    canonical: "https://www.qevoras.com/",
    languages: {
      "en-US": "https://www.qevoras.com/",
      "x-default": "https://www.qevoras.com/",
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [{ url: "/assets/images/icon.png", type: "image/png" }],
    apple: [{ url: "/assets/images/icon.png" }],
  },
  manifest: "/site.webmanifest",
  appleWebApp: {
    capable: true,
    title: "Qevoras",
    statusBarStyle: "default",
  },
  formatDetection: {
    telephone: false,
  },
  openGraph: {
    type: "website",
    url: "https://www.qevoras.com/",
    siteName: "Qevoras",
    locale: "en_US",
    title: "Qevoras — Free 3D & Vector QR Code Maker (100% Offline & Private)",
    description:
      "Craft scan-stopping, custom branded QR codes with live interactive preview, custom shapes, luxury palettes, and infinite vector SVG export. 100% private & offline.",
    images: [
      {
        url: "https://www.qevoras.com/assets/images/qevoras-social-landscape.png",
        secureUrl:
          "https://www.qevoras.com/assets/images/qevoras-social-landscape.png",
        width: 1200,
        height: 630,
        alt: "Qevoras — Free 3D & Vector QR Code Maker with Infinite SVG Export",
        type: "image/png",
      },
      {
        url: "https://www.qevoras.com/assets/images/play-store-feature-graphic.png",
        secureUrl:
          "https://www.qevoras.com/assets/images/play-store-feature-graphic.png",
        width: 1024,
        height: 500,
        alt: "Qevoras — Artistic 3D & Vector QR Code Maker Showcase",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@mrafiqdot825",
    creator: "@mrafiqdot825",
    title: "Qevoras — Free 3D & Vector QR Code Maker",
    description:
      "Craft scan-stopping, on-brand QR codes with vector SVG export and 100% on-device privacy. Zero tracking redirects, zero expiry.",
    images: [
      {
        url: "https://www.qevoras.com/assets/images/qevoras-social-landscape.png",
        alt: "Qevoras — Free 3D & Vector QR Code Maker with Infinite SVG Export",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`scroll-smooth ${urbanist.variable} ${gildaDisplay.variable}`}
    >
      <body className="min-h-screen text-[#1d1a1c] antialiased selection:bg-[#4A0F3A] selection:text-white">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[110] focus:px-4 focus:py-2.5 focus:bg-[#1d1a1c] focus:text-white focus:text-sm focus:font-semibold focus:rounded-xl focus:shadow-lg focus:outline-2 focus:outline-offset-2 focus:outline-[#f39419]"
        >
          Skip to main content
        </a>
        <Script
          src="https://www.googletagmanager.com/gtm.js?id=GTM-5NFXTSM5"
          strategy="afterInteractive"
        />
        <Script id="google-analytics-gtag" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
          `}
        </Script>
        <GlassTransitionProvider>
          <FlashlightProvider>
            <PremiumToastProvider>
              {children}
              <PondRippleOverlay />
              <CustomCursor />
            </PremiumToastProvider>
          </FlashlightProvider>
        </GlassTransitionProvider>
      </body>
    </html>
  );
}
