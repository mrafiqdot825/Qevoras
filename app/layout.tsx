import type { Metadata } from "next";
import { Geist, Geist_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "QEVORAS Technologies — Evolving Intelligence. Engineering the Future.",
    template: "%s | QEVORAS Technologies",
  },
  description:
    "QEVORAS Technologies is an independent global technology company specializing in software engineering, artificial intelligence, mobile applications, SaaS development, and intelligent automation.",
  openGraph: {
    title: "QEVORAS Technologies — Evolving Intelligence. Engineering the Future.",
    description:
      "Software engineering, artificial intelligence, mobile applications, SaaS development, and intelligent automation.",
    images: [
      {
        url: "/brand/qevora-banner.jpg",
        width: 1024,
        height: 682,
        alt: "QEVORAS Technologies — Evolving Intelligence. Engineering the Future.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "QEVORAS Technologies — Evolving Intelligence. Engineering the Future.",
    description:
      "Software engineering, artificial intelligence, mobile applications, SaaS development, and intelligent automation.",
    images: ["/brand/qevora-banner.jpg"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${plusJakartaSans.variable} ${geistMono.variable} h-full dark`}
    >
      <body className="min-h-full flex flex-col bg-[#080810] text-white antialiased selection:bg-[#762BFF]/35 selection:text-white">
        <Navbar />
        <main className="flex-1 animate-page-in">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
