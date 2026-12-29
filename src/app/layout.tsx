import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import styles from "./PagePolish.module.css";
import LandingNavbar from "@/components/LandingNavbar";
import BackToTop from "@/components/BackToTop";
import SiteFooter from "@/components/SiteFooter";

const geistSans = localFont({
  src: "./fonts/geist-latin.woff2",
  variable: "--font-geist-sans",
  weight: "100 900",
  display: "swap",
});

const geistMono = localFont({
  src: "./fonts/geist-mono-latin.woff2",
  variable: "--font-geist-mono",
  weight: "100 900",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sky - Trading Platform Coming Soon",
  description: "Sky is coming soon. Discover AI-powered insights, copy trading, paper trading, and community learning.",
  keywords: ["trading", "stocks", "AI trading", "copy trading", "investment", "portfolio management"],
  openGraph: {
    title: "Sky - Trading Platform Coming Soon",
    description: "Sky is coming soon. Discover AI-powered insights, copy trading, paper trading, and community learning.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${styles.surface} antialiased`}
      >
        <LandingNavbar />
        {children}
        <SiteFooter />
        <BackToTop />
      </body>
    </html>
  );
}
