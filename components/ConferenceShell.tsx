"use client";

import { usePathname } from "next/navigation";
import { siteConfig } from "@/lib/conference";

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

          {/* Sponsored By */}
          <section>
            <h2 className="section-bar-heading mb-3">Sponsored By</h2>
            <div className="flex flex-col gap-5 rounded-xl border border-slate-200 bg-white p-5 shadow-2xs">
              <div className="text-center">
                <img
                  src="/images/poornima/sponsor-ieee-pce.png"
                  alt="IEEE Delhi Section and Poornima College of Engineering"
                  className="mx-auto h-20 w-full object-contain"
                />
                <div className="mt-2.5 space-y-0.5">
                  <p className="text-sm font-bold text-navy-900">IEEE Delhi Section</p>
                  <p className="text-xs font-medium text-slate-600">
                    Technical &amp; Financial Sponsor
                  </p>
                  <p className="pt-1 text-sm font-bold text-navy-900">
                    Poornima College of Engineering
                  </p>
                  <p className="text-xs font-medium text-slate-600">Jaipur, Rajasthan, India</p>
                </div>
              </div>

              <div className="border-t border-slate-100 pt-5 text-center">
                <img
                  src="/images/poornima/sponsor-societies.png"
                  alt="IEI, ISTE, and ISLE"
                  className="mx-auto h-20 w-full object-contain"
                />
                <ul className="mt-2.5 space-y-1 text-xs font-semibold text-navy-900">
                  <li>The Institution of Engineers (India) — IEI</li>
                  <li>Indian Society for Technical Education — ISTE</li>
                  <li>Indian Society of Lighting Engineers — ISLE</li>
                </ul>
              </div>
            </div>
          </section>
        </aside>
      </div>
    </>
  );
}
