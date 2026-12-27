import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ICRAIE 2020 — 4th IEEE International Conference on Recent Advances and Innovations in Engineering",
  description:
    "4th IEEE International Conference and Workshops on Recent Advances and Innovations in Engineering (IEEE Record #50510). December 1–3, 2020 · Jaipur, Rajasthan, India.",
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
