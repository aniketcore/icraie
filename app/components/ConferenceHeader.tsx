"use client";

import React, { useState } from "react";
import { ConferenceCrest } from "./ConferenceAssets";
import { CalendarIcon, MapPinIcon, MenuIcon, CloseIcon } from "./Icons";
import { CONFERENCE_META } from "../data/conference";

interface ConferenceHeaderProps {
  onOpenSubmit: () => void;
}

const NAV_LINKS = [
  { href: "#scope", label: "Scope" },
  { href: "#cfp", label: "Call for Papers" },
  { href: "#keynotes", label: "Keynotes" },
  { href: "#program", label: "Program" },
  { href: "#committees", label: "Committees" },
  { href: "#registration", label: "Registration" },
  { href: "#venue", label: "Venue" },
];

export function ConferenceHeader({ onOpenSubmit }: ConferenceHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#071426]/95 backdrop-blur-md border-b border-[#D4A853]/25 text-white">
      {/* Top Institutional Utility Bar */}
      <div className="bg-[#040C18] text-[#CBD5E1] text-xs border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <span className="font-semibold text-[#E5C07B]">{CONFERENCE_META.edition}</span>
            <span className="inline-flex items-center gap-1.5">
              <CalendarIcon className="w-3.5 h-3.5 text-[#D4A853]" />
              {CONFERENCE_META.dates}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPinIcon className="w-3.5 h-3.5 text-[#D4A853]" />
              {CONFERENCE_META.venueShort}, {CONFERENCE_META.location}
            </span>
          </div>
          <div className="hidden sm:flex items-center gap-4">
            <span>Indexed: {CONFERENCE_META.proceedingsPublisher}</span>
            <span className="text-white/25">|</span>
            <a href={`mailto:${CONFERENCE_META.contactEmail}`} className="text-[#E5C07B] hover:text-white transition-colors">
              Secretariat
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          <a href="#" className="flex items-center gap-3 group shrink-0">
            <ConferenceCrest className="w-10 h-10 shrink-0 transition-transform group-hover:scale-105" />
            <div className="leading-tight">
              <div className="font-serif-display text-lg font-semibold tracking-tight text-white group-hover:text-[#E5C07B] transition-colors">
                ICRAIE 2027
              </div>
              <div className="text-[11px] text-[#94A3B8] hidden sm:block">
                Robotics, Automation &amp; Intelligent Engineering
              </div>
            </div>
          </a>

          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-6">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[#CBD5E1] hover:text-white border-b-2 border-transparent hover:border-[#D4A853] py-1 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onOpenSubmit}
              className="hidden sm:inline-flex items-center justify-center rounded-sm bg-[#B81D48] px-4 py-2 text-sm font-semibold text-white hover:bg-[#961438] shadow-sm shadow-[#B81D48]/30 border border-[#E5C07B]/30 transition-all cursor-pointer"
            >
              Submit Paper
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden inline-flex items-center justify-center rounded-sm border border-white/20 p-2 text-white hover:bg-white/10"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <CloseIcon className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-white/15 bg-[#09182D] px-4 py-4 space-y-2">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block py-2 text-sm font-medium text-[#E2E8F0] hover:text-[#E5C07B] border-b border-white/10"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenSubmit();
            }}
            className="w-full mt-2 rounded-sm bg-[#B81D48] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#961438]"
          >
            Submit Paper
          </button>
        </div>
      )}
    </header>
  );
}
