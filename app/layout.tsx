import type { Metadata } from "next";
import { ConferenceShell } from "./components/ConferenceShell";
import "./globals.css";

export const metadata: Metadata = {
  title: "ICRAIE 2027 — 4th International Conference on Research in Applied Informatics & Engineering",
  description:
    "Official website of ICRAIE 2027, hosted at ETH Zürich, Switzerland, October 14–16, 2027. Call for papers, keynote speakers, technical program, and registration.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Source+Serif+4:ital,opsz,wght@0,8..60,400;0,8..60,600;0,8..60,700;1,8..60,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-white text-[#1c2430]">
        <ConferenceShell>{children}</ConferenceShell>
      </body>
    </html>
  );
}
