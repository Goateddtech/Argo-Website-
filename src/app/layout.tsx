import type { Metadata } from "next";
import { Inter_Tight, Fraunces } from "next/font/google";

import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { SmoothScroll } from "@/components/providers/smooth-scroll";
import { ScrollProgress } from "@/components/providers/scroll-progress";
import { CursorGlow } from "@/components/providers/cursor-glow";
import { siteConfig } from "@/lib/site";
import "./globals.css";

// Primary type system — tight, modern, Apple-clean. UI, body, most headlines.
const interTight = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-inter-tight",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

// Editorial accent — refined modern serif for select headline moments.
const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — ${siteConfig.tagline}`,
    template: `%s — ${siteConfig.name}`,
  },
  description: siteConfig.description,
  openGraph: {
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    type: "website",
  },
  icons: {
    icon: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body
        className={`${interTight.variable} ${fraunces.variable} antialiased`}
      >
        <SmoothScroll />
        <ScrollProgress />
        <CursorGlow />
        <SiteHeader />
        <main className="relative z-[2]">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
