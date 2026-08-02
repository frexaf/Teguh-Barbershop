import type { Metadata, Viewport } from "next";
import { Oswald, Inter } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/config/site.config";

// Archivo — neutral grotesk for all UI/body text (editorial, slightly condensed).
const oswald = Oswald({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-oswald",
});

// Inter — high-contrast serif used only for the wordmark and big display
// headings, for that premium fashion-editorial feel.
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  title: siteConfig.businessName,
  description: siteConfig.tagline,
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="id"
      className={`${oswald.variable} ${inter.variable}`}
      style={
        {
          "--brand": siteConfig.primaryColor,
          "--accent": siteConfig.accentColor,
        } as React.CSSProperties
      }
    >
      <body>{children}</body>
    </html>
  );
}
