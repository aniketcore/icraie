"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { CONFERENCE_META } from "../data/conference";

const NAV_ITEMS = [
  { href: "/", label: "Overview" },
  { href: "/call-for-papers", label: "Call for Papers" },
  { href: "/keynotes", label: "Keynotes" },
  { href: "/program", label: "Program" },
  { href: "/committees", label: "Committees" },
  { href: "/registration", label: "Registration" },
  { href: "/venue", label: "Venue" },
];

export function ConferenceHeader({ onOpenSubmission }: { onOpenSubmission: () => void }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-[#d8dee6] bg-white/95 backdrop-blur-sm">
      {/* Top institutional utility strip */}
      <div className="bg-[#091b2c] text-xs text-slate-200">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-1.5 sm:px-6">
          <span className="truncate">
            In cooperation with the Swiss Society for Informatics &amp; European Engineering Proceedings
          </span>
          <div className="flex items-center gap-4">
            <a
              href={`mailto:${CONFERENCE_META.secretariatEmail}`}
              className="hover:text-white hover:underline"
            >
              {CONFERENCE_META.secretariatEmail}
            </a>
            <span className="hidden text-slate-500 sm:inline">|</span>
            <Link href="/call-for-papers" className="hidden hover:text-white hover:underline sm:inline">
              ISSN 2790-4412
            </Link>
          </div>
        </div>
      </div>

      {/* Main navigation bar */}
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-3 text-left no-underline">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#0f2942] bg-[#0f2942] text-xs font-bold tracking-wider text-white">
            IC27
          </div>
          <div>
            <div className="font-serif-academic text-lg font-bold leading-tight text-[#0f2942]">
              {CONFERENCE_META.acronym}
            </div>
            <div className="hidden text-xs text-[#526071] sm:block">
              Zürich, Switzerland · Oct 14–16, 2027
            </div>
          </div>
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-5 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`border-b-2 py-1 text-sm font-medium transition-colors ${
                  isActive
                    ? "border-[#8b1e3f] text-[#8b1e3f]"
                    : "border-transparent text-[#1c2430] hover:text-[#8b1e3f]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <button
            type="button"
            onClick={onOpenSubmission}
            className="cursor-pointer border border-[#8b1e3f] bg-[#8b1e3f] px-3.5 py-1.5 text-sm font-medium text-white transition-colors hover:bg-[#6e1631]"
          >
            Submit Paper
          </button>
        </nav>

        <button
          type="button"
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="cursor-pointer border border-[#d8dee6] px-3 py-1.5 text-sm font-medium text-[#0f2942] lg:hidden"
        >
          {mobileOpen ? "Close" : "Menu"}
        </button>
      </div>

      {/* Mobile menu drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#d8dee6] bg-[#f6f7f9] px-4 py-4 lg:hidden"
        >
          <div className="flex flex-col gap-2.5">
            {NAV_ITEMS.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`py-1 text-sm font-medium ${
                    isActive ? "font-semibold text-[#8b1e3f]" : "text-[#1c2430] hover:text-[#8b1e3f]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenSubmission();
              }}
              className="mt-2 w-full cursor-pointer bg-[#8b1e3f] px-4 py-2 text-center text-sm font-medium text-white hover:bg-[#6e1631]"
            >
              Submit Paper
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
