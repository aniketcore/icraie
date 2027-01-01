"use client";

import { usePathname } from "next/navigation";
import { importantDates, siteConfig } from "@/lib/conference";

const announcements = [
  `${siteConfig.fullName} (${siteConfig.shortName}) — ${siteConfig.dates} at ${siteConfig.venueShort}, Jaipur.`,
  `Full paper submission deadline: 30 June 2027 · Camera-ready: 30 October 2027 · Registration: 15 November 2027.`,
  `Accepted and presented papers are submitted to IEEE Xplore Digital Library (${siteConfig.ieeeRecord}).`,
];

export function ConferenceShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isHome = pathname === "/";

  return (
    <>
      {/* Home Full-Width Campus Hero (placed before ticker, matching PERCAA flow) */}
      {isHome && (
        <section className="relative overflow-hidden bg-navy-900 text-white">
          <img
            src="/images/poornima/featured-campus.jpg"
            alt="Poornima College of Engineering, Jaipur"
            className="absolute inset-0 h-full w-full object-cover object-center opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a1d30]/95 via-[#0f2942]/85 to-[#1e5f99]/65" />

          <div className="relative mx-auto flex min-h-[420px] max-w-[1320px] flex-col justify-center px-4 py-16 sm:px-6 lg:min-h-[460px]">
            <div className="max-w-3xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center rounded-full border border-white/25 bg-white/10 px-3 py-1 text-xs font-bold tracking-wide text-sky-100 backdrop-blur-xs">
                  {siteConfig.ieeeRecord}
                </span>
                <span className="inline-flex items-center rounded-full border border-white/25 bg-white/10 px-3 py-1 text-xs font-bold tracking-wide text-sky-100 backdrop-blur-xs">
                  {siteConfig.edition}
                </span>
              </div>

              <h1 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl">
                {siteConfig.fullName}
              </h1>

              <p className="mt-4 text-base font-medium text-sky-200 sm:text-lg">
                {siteConfig.shortName} &middot; {siteConfig.dates} &middot;{" "}
                {siteConfig.venueShort}, Jaipur
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={siteConfig.links.paperSubmission}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center rounded-md bg-white px-5 py-2.5 text-sm font-bold text-navy-900 shadow-sm transition-colors hover:bg-sky-50"
                >
                  Submit Paper
                </a>
                <a
                  href="/registration"
                  className="inline-flex items-center justify-center rounded-md border border-white/35 bg-white/10 px-5 py-2.5 text-sm font-bold text-white backdrop-blur-xs transition-colors hover:bg-white/20"
                >
                  Registration
                </a>
                <a
                  href="/schedule"
                  className="inline-flex items-center justify-center rounded-md border border-white/25 px-5 py-2.5 text-sm font-semibold text-slate-100 transition-colors hover:bg-white/10 hover:text-white"
                >
                  View Schedule
                </a>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* PERCAA-style Important Announcements Ticker Strip */}
      <div
        className="ticker-banner flex w-full items-center overflow-hidden border-y border-slate-200 bg-white py-1.5"
        role="region"
        aria-label="Important announcements"
      >
        <div className="relative z-10 flex shrink-0 items-center bg-white pl-3 pr-3 sm:pl-6">
          <span className="rounded-sm bg-gradient-to-r from-[#0f2942] to-[#1e5f99] px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-widest text-white shadow-2xs">
            Important
          </span>
        </div>
        <div className="relative min-w-0 flex-1 overflow-hidden">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-6 bg-gradient-to-r from-white to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-6 bg-gradient-to-l from-white to-transparent" />
          <div className="ticker-track">
            <div className="ticker-group">
              {announcements.map((msg, idx) => (
                <span
                  key={`a-${idx}`}
                  className="shrink-0 whitespace-nowrap pr-12 text-xs font-semibold text-navy-900 sm:text-sm"
                >
                  &bull;&nbsp; {msg}
                </span>
              ))}
            </div>
            <div className="ticker-group" aria-hidden="true">
              {announcements.map((msg, idx) => (
                <span
                  key={`b-${idx}`}
                  className="shrink-0 whitespace-nowrap pr-12 text-xs font-semibold text-navy-900 sm:text-sm"
                >
                  &bull;&nbsp; {msg}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* PERCAA-style Two-Column Body + Sticky Right Sidebar */}
      <div className="mx-auto flex w-full max-w-[1320px] flex-col items-start gap-8 px-4 py-10 sm:px-6 lg:flex-row lg:py-12">
        <main className="w-full min-w-0 flex-1">{children}</main>

        <aside
          aria-label="Conference sidebar"
          className="w-full shrink-0 space-y-6 lg:sticky lg:top-[84px] lg:w-[330px]"
        >
          {/* Organized By */}
          <section>
            <h2 className="section-bar-heading mb-3">Organized By</h2>
            <div className="flex flex-col items-center gap-4 rounded-xl border border-slate-200 bg-white p-5 text-center shadow-2xs">
              <img
                src="/images/poornima/pce-logo.png"
                alt="Poornima College of Engineering"
                className="h-20 w-20 object-contain"
              />
              <div>
                <p className="text-sm font-bold text-navy-900">
                  Poornima College of Engineering
                </p>
                <p className="text-xs text-slate-600">Jaipur, Rajasthan, India</p>
              </div>
              <div className="w-full border-t border-slate-100 pt-3">
                <p className="text-[11px] font-bold uppercase tracking-wider text-brand-700">
                  In Collaboration With
                </p>
                <p className="mt-1 text-xs font-semibold text-slate-800">
                  Universiti Teknologi MARA (UiTM) Kedah Branch, Malaysia
                </p>
              </div>
            </div>
          </section>

          {/* Important Dates Table */}
          <section>
            <h2 className="section-bar-heading mb-3">Important Dates</h2>
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xs">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-navy-900 text-white">
                  <tr>
                    <th className="px-3.5 py-2.5 font-bold">Event</th>
                    <th className="px-3.5 py-2.5 text-right font-bold">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {importantDates.map((item) => (
                    <tr
                      key={item.label}
                      className={item.highlight ? "bg-brand-50/80" : "hover:bg-slate-50"}
                    >
                      <td className="px-3.5 py-2.5 font-medium text-slate-700">
                        {item.label}
                      </td>
                      <td
                        className={`whitespace-nowrap px-3.5 py-2.5 text-right font-bold ${
                          item.highlight ? "text-brand-700" : "text-navy-900"
                        }`}
                      >
                        {item.date}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Sponsored By */}
          <section>
            <h2 className="section-bar-heading mb-3">Sponsored By</h2>
            <div className="flex flex-col items-center gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-2xs">
              <img
                src="/images/poornima/sponsor-ieee-pce.png"
                alt="IEEE Delhi Section and Poornima College of Engineering"
                className="h-12 w-auto object-contain"
              />
              <div className="w-full border-t border-slate-100 pt-3 flex justify-center">
                <img
                  src="/images/poornima/sponsor-societies.png"
                  alt="IEI, ISTE, and ISLE"
                  className="h-11 w-auto object-contain"
                />
              </div>
            </div>
          </section>
        </aside>
      </div>
    </>
  );
}
