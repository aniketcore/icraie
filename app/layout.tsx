import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { siteConfig } from "@/lib/conference";

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.shortName} | ${siteConfig.fullName}`,
    template: `%s | ${siteConfig.shortName}`,
  },
  description: `${siteConfig.fullName} (${siteConfig.ieeeRecord}), ${siteConfig.dates} at ${siteConfig.venueShort}, ${siteConfig.city}.`,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col bg-white text-slate-900">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
