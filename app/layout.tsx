import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ICRAIE 2027 — 14th International Conference on Robotics, Automation & Intelligent Engineering",
  description:
    "Annual international academic symposium on autonomous robotics, precision control, edge intelligence, and human-centered automation. October 14–17, 2027 · Zurich, Switzerland.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;0,6..72,600;0,6..72,700;1,6..72,400;1,6..72,500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased selection:bg-[#8C1D40]/15 selection:text-[#0F233C]">
        {children}
      </body>
    </html>
  );
}
