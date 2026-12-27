"use client";

import React, { useState, useEffect } from "react";
import {
  ACADEMIC_PARTNERS,
  COMMITTEE_MEMBERS,
  CONFERENCE_META,
  IMPORTANT_DATES,
  REGISTRATION_TIERS,
  RESEARCH_TRACKS,
} from "../data/conference";
import { ConferenceHeader } from "./ConferenceHeader";
import { KeynoteSection } from "./KeynoteSection";
import { ProgramScheduleSection } from "./ProgramScheduleSection";
import { SubmissionModal } from "./SubmissionModal";
import { ConferenceCrest } from "./ConferenceAssets";
import {
  AwardIcon,
  BookOpenIcon,
  CheckIcon,
  DownloadIcon,
  FileTextIcon,
  MailIcon,
  MapPinIcon,
  UsersIcon,
} from "./Icons";

type Currency = "USD" | "EUR" | "INR";

const CURRENCY_RATES: Record<Currency, { symbol: string; mult: number }> = {
  USD: { symbol: "$", mult: 1 },
  EUR: { symbol: "€", mult: 0.92 },
  INR: { symbol: "₹", mult: 74 },
};

function convertFee(chfString: string, currency: Currency): string {
  const num = parseInt(chfString.replace(/[^0-9]/g, ""), 10);
  if (Number.isNaN(num)) return chfString;
  const { symbol, mult } = CURRENCY_RATES[currency];
  const converted = Math.round((num * mult) / 5) * 5;
  return `${symbol}${converted}`;
}

const CAMPUS_HALLS = [
  {
    id: "main-auditorium",
    name: "Main Auditorium · PCE Jaipur",
    capacity: "Plenary",
    purpose: "Opening Ceremony, Keynote Lectures & Valedictory Session",
    equipment: "ISI-6, RIICO Institutional Area, Goner Road, Sitapura, Jaipur 302022",
  },
  {
    id: "track-halls",
    name: "Track Halls (CS/IT, ECE, EE)",
    capacity: "3 Tracks",
    purpose: "Oral Presentations (15 min talk + 3–5 min Q&A)",
    equipment: "icraie.cse@poornima.org · icraie.ece@poornima.org · icraie.ee@poornima.org",
  },
  {
    id: "poster-area",
    name: "Poster & Exhibition Area",
    capacity: "A3 Posters",
    purpose: "Poster Presentations (3–4 A3 size posters) & Sponsor Stalls",
    equipment: "Bronze, Silver, Gold & Platinum Patron Display Stalls",
  },
  {
    id: "workshops",
    name: "Workshop & Tutorial Rooms",
    capacity: "Dec 3, 2020",
    purpose: "One-Day Workshops (6–7 hrs) & Half/Full-Day Tutorials",
    equipment: "icraie.wschair@poornima.org · icraie.tutorialchair@poornima.edu.in",
  },
];

const WAYFINDER = [
  { href: "#scope", label: "01 Scope" },
  { href: "#cfp", label: "02 Tracks" },
  { href: "#keynotes", label: "03 Keynotes" },
  { href: "#program", label: "04 Program" },
  { href: "#committees", label: "05 Committees" },
  { href: "#registration", label: "06 Registration" },
  { href: "#venue", label: "07 Venue" },
];

export function ConferencePageClient() {
  const [submitModalOpen, setSubmitModalOpen] = useState(false);
  const [activeTrackId, setActiveTrackId] = useState(RESEARCH_TRACKS[0].id);
  const [activeHallId, setActiveHallId] = useState(CAMPUS_HALLS[0].id);
  const [currency, setCurrency] = useState<Currency>("USD");
  const [registeredNotice, setRegisteredNotice] = useState<string | null>(null);
  const [countdown, setCountdown] = useState({ days: 291, hours: 9, mins: 42 });

  useEffect(() => {
    const target = new Date("2020-12-01T09:00:00+05:30").getTime();
    const update = () => {
      const diff = Math.max(0, target - Date.now());
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const mins = Math.floor((diff / (1000 * 60)) % 60);
      setCountdown({ days, hours, mins });
    };
    update();
    const id = setInterval(update, 60000);
    return () => clearInterval(id);
  }, []);

  const selectedTrack =
    RESEARCH_TRACKS.find((t) => t.id === activeTrackId) ?? RESEARCH_TRACKS[0];
  const selectedHall =
    CAMPUS_HALLS.find((h) => h.id === activeHallId) ?? CAMPUS_HALLS[0];

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#0B1626]">
      <ConferenceHeader onOpenSubmit={() => setSubmitModalOpen(true)} />

      {/* Architectural Section Wayfinder Strip */}
      <div className="hidden md:block bg-[#040C18] border-b border-white/10 text-[11px] font-mono text-[#94A3B8]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-2 flex items-center justify-between">
          <span className="text-[#E5C07B] font-semibold">SYMPOSIUM DOSSIER</span>
          <div className="flex items-center gap-5">
            {WAYFINDER.map((item) => (
              <a key={item.href} href={item.href} className="hover:text-[#E5C07B] transition-colors">
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      <main className="flex-1">
        {/* FLAT ARCHITECTURAL HERO (ZERO GRADIENTS) */}
        <section className="relative bg-[#071426] text-white overflow-hidden bg-architectural-grid border-b-4 border-[#D4A853]">
          {/* Oversized Editorial Numeral Watermark */}
          <div
            aria-hidden="true"
            className="pointer-events-none select-none absolute -left-8 bottom-4 font-serif-display text-[160px] sm:text-[240px] font-bold leading-none text-white/[0.03] tracking-tighter"
          >
            MMXX
          </div>

          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-14 pb-24 sm:pt-20 sm:pb-28">
            <div className="grid lg:grid-cols-12 gap-12 items-center">
              {/* Left Column */}
              <div className="lg:col-span-6 space-y-6">
                <div className="inline-flex items-center gap-2.5 border border-[#D4A853] bg-[#0D213F] px-3.5 py-1.5 rounded-sm text-xs font-semibold text-[#E5C07B]">
                  <span className="w-2 h-2 rounded-full bg-[#B81D48]" />
                  <span>{CONFERENCE_META.edition} · Jaipur, India</span>
                </div>

                <h1 className="font-serif-display text-4xl sm:text-5xl lg:text-6xl font-semibold text-white tracking-tight leading-[1.06]">
                  {CONFERENCE_META.fullTitle}
                </h1>

                <p className="text-base sm:text-lg text-[#CBD5E1] leading-relaxed max-w-xl">
                  Organized by UiTM Kedah Branch, Malaysia in collaboration with{" "}
                  <span className="text-white font-semibold underline decoration-[#D4A853] underline-offset-4">
                    Poornima College of Engineering
                  </span>{" "}
                  , Jaipur, Rajasthan, India under IEEE Conference Record #50510.
                </p>

                {/* Live Symposium Countdown Bar */}
                <div className="inline-flex items-center gap-5 bg-[#040C18] border border-[#D4A853]/50 px-5 py-3.5 rounded-sm">
                  <div className="text-[11px] uppercase tracking-wider text-[#94A3B8] font-semibold">
                    Opening<br />Plenary
                  </div>
                  <div className="h-8 w-px bg-white/15" />
                  <div className="flex items-baseline gap-4 font-mono">
                    <div>
                      <span className="text-2xl font-bold text-[#E5C07B]">{countdown.days}</span>
                      <span className="text-[11px] text-[#94A3B8] ml-1">DAYS</span>
                    </div>
                    <div>
                      <span className="text-2xl font-bold text-white">{countdown.hours}</span>
                      <span className="text-[11px] text-[#94A3B8] ml-1">HRS</span>
                    </div>
                    <div>
                      <span className="text-2xl font-bold text-white">{countdown.mins}</span>
                      <span className="text-[11px] text-[#94A3B8] ml-1">MIN</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3.5 pt-2">
                  <button
                    type="button"
                    onClick={() => setSubmitModalOpen(true)}
                    className="inline-flex items-center gap-2 rounded-sm bg-[#B81D48] px-6 py-3 text-sm font-semibold text-white hover:bg-[#961438] border border-[#E5C07B]/50 transition-colors cursor-pointer"
                  >
                    <FileTextIcon className="w-4 h-4" />
                    Submit Manuscript
                  </button>
                  <a
                    href="#cfp"
                    className="inline-flex items-center gap-2 rounded-sm border-2 border-[#D4A853] bg-[#0D213F] px-6 py-3 text-sm font-semibold text-[#E5C07B] hover:bg-[#D4A853] hover:text-[#071426] transition-colors"
                  >
                    <BookOpenIcon className="w-4 h-4" />
                    Explore Call for Papers
                  </a>
                </div>
              </div>

              {/* Right Column: Gold-Framed Architectural Plate */}
              <div className="lg:col-span-6">
                <figure className="relative border-2 border-[#D4A853] bg-[#040C18] p-2.5 rounded-sm">
                  <img
                    src="/images/poornima/featured-campus.jpg"
                    alt="ICRAIE 2020 Symposium Illustration — Poornima College of Engineering, Jaipur"
                    className="w-full h-auto block rounded-sm"
                  />
                  <figcaption className="px-3 pt-3 pb-1 flex flex-wrap items-center justify-between gap-2 text-xs text-[#CBD5E1]">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPinIcon className="w-3.5 h-3.5 text-[#E5C07B]" />
                      Poornima College of Engineering · Jaipur
                    </span>
                    <span className="font-mono text-[11px] text-[#E5C07B]">
                      DEC 1–3, 2020 · IV EDITION
                    </span>
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>

        {/* FLOATING IMPORTANT DATES RIBBON */}
        <section aria-label="Important Dates" className="relative z-10 -mt-12 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {IMPORTANT_DATES.map((item) => (
              <div
                key={item.milestone}
                className="bg-white border-2 border-[#071426] border-t-4 border-t-[#B81D48] p-4 rounded-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span
                      className={`text-[11px] font-bold px-2 py-0.5 rounded-sm ${
                        item.status === "Open"
                          ? "bg-[#B81D48] text-white"
                          : item.status === "Conference"
                          ? "bg-[#071426] text-[#E5C07B]"
                          : "bg-[#F1EFE9] text-[#071426]"
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>
                  <h2 className="text-xs font-bold text-[#2C3A4B] leading-snug">
                    {item.milestone}
                  </h2>
                </div>
                <div className="mt-2.5">
                  <p className="font-serif-display text-xl font-semibold text-[#071426]">
                    {item.date}
                  </p>
                  <p className="text-[11px] text-[#5A687A] mt-0.5 leading-snug">{item.note}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SCOPE & PROCEEDINGS OVERVIEW */}
        <section id="scope" className="py-20 sm:py-24 bg-[#FAF9F6] bg-light-grid border-b border-[#DEDAD0]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-12 gap-12 items-start">
              <div className="lg:col-span-7 space-y-5">
                <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#B81D48]">
                  01 · Scholarly Mandate &amp; Archival Indexing
                </span>
                <h2 className="font-serif-display text-3xl sm:text-5xl font-semibold text-[#0B1626] tracking-tight">
                  Where Analytical Rigor Meets Embodied Intelligence
                </h2>
                <p className="text-base sm:text-lg text-[#2C3A4B] leading-relaxed">
                  Organized by Universiti Teknologi MARA (UiTM) Kedah Branch in collaboration with
                  Poornima College of Engineering, Jaipur, Rajasthan, India, ICRAIE 2020 provides an
                  international platform for researchers, academicians, and industry practitioners to
                  share recent advances across CS/IT, ECE, and Electrical Engineering.
                </p>
                <p className="text-base text-[#2C3A4B] leading-relaxed">
                  Accepted manuscripts are published in the permanent{" "}
                  <strong className="font-semibold text-[#071426]">
                    {CONFERENCE_META.proceedingsPublisher}
                  </strong>{" "}
                  for possible publication. Previous editions of ICRAIE (2014, 2016, 2018, 2019) were
                  organized by Poornima College of Engineering &amp; Poornima University, Jaipur, with
                  proceedings indexed and recognized internationally.
                </p>
              </div>

              <aside className="lg:col-span-5 bg-[#071426] text-white border-2 border-[#D4A853] rounded-sm p-6 sm:p-7 space-y-5">
                <div className="flex items-center justify-between border-b border-white/15 pb-3.5">
                  <h3 className="font-serif-display text-2xl font-semibold text-[#E5C07B]">
                    Symposium Benchmarks
                  </h3>
                  <AwardIcon className="w-5 h-5 text-[#E5C07B]" />
                </div>

                <dl className="grid grid-cols-2 gap-4">
                  <div className="bg-[#0D213F] border border-white/15 p-4 rounded-sm">
                    <dt className="text-xs text-[#94A3B8]">Max Similarity</dt>
                    <dd className="font-serif-display text-3xl font-semibold text-white mt-0.5">
                      {CONFERENCE_META.acceptanceRate}
                    </dd>
                  </div>
                  <div className="bg-[#0D213F] border border-white/15 p-4 rounded-sm">
                    <dt className="text-xs text-[#94A3B8]">Main Tracks</dt>
                    <dd className="font-serif-display text-3xl font-semibold text-[#E5C07B] mt-0.5">
                      {CONFERENCE_META.expectedDelegates}
                    </dd>
                  </div>
                  <div className="bg-[#0D213F] border border-white/15 p-4 rounded-sm">
                    <dt className="text-xs text-[#94A3B8]">Plenary Talks</dt>
                    <dd className="font-serif-display text-3xl font-semibold text-white mt-0.5">
                      {CONFERENCE_META.participatingCountries}
                    </dd>
                  </div>
                  <div className="bg-[#0D213F] border border-white/15 p-4 rounded-sm">
                    <dt className="text-xs text-[#94A3B8]">Review Standard</dt>
                    <dd className="font-serif-display text-xl font-semibold text-[#E5C07B] mt-1.5">
                      Double-Blind
                    </dd>
                  </div>
                </dl>

                <div className="text-xs text-[#CBD5E1] space-y-1 pt-2 border-t border-white/10">
                  <p>
                    <span className="font-semibold text-white">IEEE Record:</span>{" "}
                    <span className="font-mono text-[#E5C07B]">{CONFERENCE_META.isbn}</span>
                  </p>
                  <p>
                    <span className="font-semibold text-white">PDF eXpress:</span>{" "}
                    <span className="font-mono text-[#E5C07B]">{CONFERENCE_META.issn}</span>
                  </p>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* CALL FOR PAPERS & TRACKS */}
        <section id="cfp" className="py-20 sm:py-24 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div className="max-w-2xl">
                <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#B81D48] mb-2">
                  02 · Manuscript Solicitation
                </span>
                <h2 className="font-serif-display text-3xl sm:text-5xl font-semibold text-[#0B1626] tracking-tight">
                  Call for Papers &amp; Technical Tracks
                </h2>
                <p className="mt-3 text-base text-[#2C3A4B] leading-relaxed">
                  Original research papers are invited across four primary tracks. Select a track
                  below to inspect its technical scope and topics.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSubmitModalOpen(true)}
                className="inline-flex items-center gap-2 self-start rounded-sm bg-[#071426] text-[#E5C07B] hover:bg-[#B81D48] hover:text-white px-5 py-2.5 text-sm font-semibold transition-colors cursor-pointer"
              >
                <DownloadIcon className="w-4 h-4" />
                Open Submission Portal
              </button>
            </div>

            <div className="grid lg:grid-cols-12 gap-8 items-start">
              {/* Track Selector List */}
              <div className="lg:col-span-5 space-y-3" role="tablist" aria-label="Symposium Tracks">
                {RESEARCH_TRACKS.map((track) => {
                  const isActive = track.id === activeTrackId;
                  return (
                    <button
                      key={track.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveTrackId(track.id)}
                      className={`w-full text-left p-5 rounded-sm border-2 transition-colors cursor-pointer ${
                        isActive
                          ? "bg-[#071426] text-white border-[#D4A853]"
                          : "bg-[#FAF9F6] text-[#0B1626] border-[#DEDAD0] hover:border-[#071426]"
                      }`}
                    >
                      <div
                        className={`text-xs font-bold uppercase tracking-wider ${
                          isActive ? "text-[#E5C07B]" : "text-[#B81D48]"
                        }`}
                      >
                        {track.code}
                      </div>
                      <div className="font-serif-display text-xl font-semibold mt-0.5">
                        {track.title}
                      </div>
                      <div
                        className={`text-xs mt-1.5 ${
                          isActive ? "text-[#CBD5E1]" : "text-[#5A687A]"
                        }`}
                      >
                        Chair: {track.chair} · {track.chairAffiliation}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Active Track Details */}
              <div className="lg:col-span-7 bg-[#FAF9F6] border-2 border-[#071426] rounded-sm p-6 sm:p-8">
                <div className="border-b border-[#DEDAD0] pb-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#B81D48]">
                    {selectedTrack.code}
                  </span>
                  <h3 className="font-serif-display text-2xl sm:text-3xl font-semibold text-[#0B1626] mt-1">
                    {selectedTrack.title}
                  </h3>
                </div>

                <p className="mt-4 text-sm sm:text-base text-[#2C3A4B] leading-relaxed">
                  {selectedTrack.summary}
                </p>

                <h4 className="mt-6 text-xs font-bold text-[#071426] uppercase tracking-wider">
                  Representative Topics of Interest
                </h4>
                <ul className="mt-3 grid sm:grid-cols-2 gap-3">
                  {selectedTrack.topics.map((topic) => (
                    <li key={topic} className="flex items-start gap-2.5 text-sm text-[#0B1626]">
                      <CheckIcon className="w-4 h-4 text-[#B81D48] shrink-0 mt-0.5" />
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 pt-5 border-t border-[#DEDAD0] grid sm:grid-cols-3 gap-4 text-xs">
                  <div className="bg-white border border-[#DEDAD0] p-3 rounded-sm">
                    <span className="font-bold text-[#071426] block">Full Papers</span>
                    <span className="text-[#5A687A]">4–6 pages (A4, IEEE format)</span>
                  </div>
                  <div className="bg-white border border-[#DEDAD0] p-3 rounded-sm">
                    <span className="font-bold text-[#071426] block">Extra Pages</span>
                    <span className="text-[#5A687A]">500 INR / USD 50 per page</span>
                  </div>
                  <div className="bg-white border border-[#DEDAD0] p-3 rounded-sm">
                    <span className="font-bold text-[#B81D48] block">Similarity Cap</span>
                    <span className="text-[#5A687A]">Max 25% (Turnitin/iThenticate)</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* KEYNOTE SPEAKERS (FLAT ARCHITECTURAL GALLERY) */}
        <KeynoteSection />

        {/* TECHNICAL PROGRAM (WITH EXPANDABLE PAPER SUMMARIES) */}
        <ProgramScheduleSection />

        {/* COMMITTEES */}
        <section id="committees" className="py-20 sm:py-24 bg-[#071426] text-white border-y-2 border-[#D4A853]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
              <div className="max-w-2xl">
                <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#E5C07B] mb-2">
                  05 · Academic Governance
                </span>
                <h2 className="font-serif-display text-3xl sm:text-5xl font-semibold text-white tracking-tight">
                  Organizing &amp; Program Committee
                </h2>
              </div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#E5C07B] bg-[#0D213F] border border-[#D4A853]/40 px-4 py-2 rounded-sm">
                <UsersIcon className="w-4 h-4" />
                <span>Committees preserved from previous ICRAIE site</span>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {COMMITTEE_MEMBERS.map((member) => (
                <div
                  key={member.name}
                  className="bg-[#0D213F] border border-white/15 hover:border-[#E5C07B] p-5 rounded-sm transition-colors"
                >
                  <p className="text-xs font-bold uppercase tracking-wider text-[#E5C07B]">
                    {member.role}
                  </p>
                  <h3 className="font-serif-display text-xl font-semibold text-white mt-1.5">
                    {member.name}
                  </h3>
                  <p className="text-sm text-[#CBD5E1] mt-1">{member.affiliation}</p>
                  <p className="text-xs text-[#94A3B8]">{member.country}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* REGISTRATION WITH INTERACTIVE CURRENCY SWITCHER */}
        <section id="registration" className="py-20 sm:py-24 bg-white border-b border-[#DEDAD0]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div className="max-w-2xl">
                <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#B81D48] mb-2">
                  06 · Delegate Attendance
                </span>
                <h2 className="font-serif-display text-3xl sm:text-5xl font-semibold text-[#0B1626] tracking-tight">
                  Registration &amp; Fee Schedule
                </h2>
                <p className="mt-3 text-base text-[#2C3A4B] leading-relaxed">
                  International fees from ICRAIE 2020 (Registration deadline: November 15, 2020). Toggle currency below to estimate converted rates; exact Indian (INR) fees appear in Entitlements.
                </p>
              </div>

              <div className="inline-flex items-center rounded-sm border-2 border-[#071426] overflow-hidden self-start">
                {(["USD", "EUR", "INR"] as Currency[]).map((cur) => (
                  <button
                    key={cur}
                    type="button"
                    onClick={() => setCurrency(cur)}
                    className={`px-4 py-2 text-xs font-bold transition-colors cursor-pointer ${
                      currency === cur
                        ? "bg-[#071426] text-[#E5C07B]"
                        : "bg-white text-[#071426] hover:bg-[#FAF9F6]"
                    }`}
                  >
                    {cur}
                  </button>
                ))}
              </div>
            </div>

            <div className="overflow-x-auto border-2 border-[#071426] rounded-sm">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#071426] text-white text-xs uppercase tracking-wider">
                    <th className="py-4 px-5 font-semibold">Registration Category</th>
                    <th className="py-4 px-4 font-semibold text-[#E5C07B]">Full Package</th>
                    <th className="py-4 px-4 font-semibold">Main Conference</th>
                    <th className="py-4 px-4 font-semibold">Workshop</th>
                    <th className="py-4 px-5 font-semibold">Entitlements</th>
                    <th className="py-4 px-5 font-semibold text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DEDAD0] text-sm">
                  {REGISTRATION_TIERS.map((tier) => (
                    <tr key={tier.category} className="hover:bg-[#FAF9F6] transition-colors">
                      <td className="py-4 px-5 font-semibold text-[#0B1626]">{tier.category}</td>
                      <td className="py-4 px-4 font-bold text-[#B81D48] whitespace-nowrap text-base">
                        {convertFee(tier.earlyBird, currency)}
                      </td>
                      <td className="py-4 px-4 font-medium text-[#2C3A4B] whitespace-nowrap">
                        {convertFee(tier.standard, currency)}
                      </td>
                      <td className="py-4 px-4 text-[#5A687A] whitespace-nowrap">
                        {convertFee(tier.onsite, currency)}
                      </td>
                      <td className="py-4 px-5 text-xs text-[#2C3A4B] max-w-xs">{tier.includes}</td>
                      <td className="py-4 px-5 text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() =>
                            setRegisteredNotice(
                              `Pre-selected: ${tier.category} (${convertFee(tier.earlyBird, currency)} Full Package). Payment via Demand Draft, NEFT or Wire Transfer (Bank of India).`
                            )
                          }
                          className="rounded-sm bg-[#071426] px-3.5 py-1.5 text-xs font-semibold text-[#E5C07B] hover:bg-[#B81D48] hover:text-white transition-colors cursor-pointer"
                        >
                          Select Tier
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {registeredNotice && (
              <div className="mt-5 flex items-center justify-between gap-4 bg-[#071426] text-white border-l-4 border-[#E5C07B] px-5 py-3.5 rounded-sm text-sm">
                <span>{registeredNotice}</span>
                <button
                  type="button"
                  onClick={() => setRegisteredNotice(null)}
                  className="text-xs font-bold text-[#E5C07B] hover:underline cursor-pointer shrink-0"
                >
                  Dismiss
                </button>
              </div>
            )}
          </div>
        </section>

        {/* IMMERSIVE VENUE & CAMPUS HALL EXPLORER */}
        <section id="venue" className="py-20 sm:py-24 bg-[#FAF9F6] bg-light-grid border-b border-[#DEDAD0]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-12 gap-12 items-start">
              <div className="lg:col-span-6 space-y-4">
                <figure className="border-2 border-[#071426] bg-[#071426] p-2.5 rounded-sm">
                  <img
                    src="/images/poornima/road-map.jpg"
                    alt="Auditorium illustration for ICRAIE 2020 at Poornima College of Engineering"
                    className="w-full h-auto block rounded-sm"
                  />
                  <figcaption className="px-2 pt-3 pb-1 text-xs text-[#E5C07B] font-medium">
                    Poornima College of Engineering — Sitapura, Jaipur, Rajasthan 302022
                  </figcaption>
                </figure>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="bg-white border border-[#DEDAD0] border-t-2 border-t-[#071426] p-4 rounded-sm">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-[#B81D48]">
                      How to Reach
                    </h3>
                    <p className="mt-1.5 text-xs text-[#2C3A4B] leading-relaxed">
                      ~12 km from Sanganer Airport (Jaipur), ~15 km from Durgapura railway station, and ~22 km from Sindhi Camp bus stand (NH-8, NH-11, NH-12).
                    </p>
                  </div>
                  <div className="bg-white border border-[#DEDAD0] border-t-2 border-t-[#D4A853] p-4 rounded-sm">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-[#B81D48]">
                      Accommodation &amp; Contact
                    </h3>
                    <p className="mt-1.5 text-xs text-[#2C3A4B] leading-relaxed">
                      Limited paid hostel accommodation on prior request. Contact Dr. Mahesh Bundele at{" "}
                      <span className="font-mono font-bold text-[#071426]">+91-9828999440</span>.
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6 space-y-6">
                <div>
                  <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#B81D48]">
                    07 · Poornima College of Engineering, Jaipur
                  </span>
                  <h2 className="font-serif-display text-3xl sm:text-5xl font-semibold text-[#0B1626] tracking-tight mt-1">
                    Campus Halls &amp; Facilities
                  </h2>
                  <p className="mt-3 text-base text-[#2C3A4B] leading-relaxed">
                    Overview of the conference spaces at ISI-6, RIICO Institutional Area, Goner Road, Sitapura, Jaipur – 302022, Rajasthan, India.
                  </p>
                </div>

                {/* Interactive Hall Selector */}
                <div className="grid grid-cols-2 gap-2.5">
                  {CAMPUS_HALLS.map((hall) => {
                    const active = hall.id === activeHallId;
                    return (
                      <button
                        key={hall.id}
                        type="button"
                        onClick={() => setActiveHallId(hall.id)}
                        className={`text-left p-3.5 rounded-sm border-2 transition-colors cursor-pointer ${
                          active
                            ? "bg-[#071426] text-white border-[#D4A853]"
                            : "bg-white text-[#0B1626] border-[#DEDAD0] hover:border-[#071426]"
                        }`}
                      >
                        <div className={`text-[11px] font-mono font-bold ${active ? "text-[#E5C07B]" : "text-[#B81D48]"}`}>
                          {hall.capacity}
                        </div>
                        <div className="font-serif-display text-base font-semibold mt-0.5 leading-snug">
                          {hall.name}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Selected Hall Specification Card */}
                <div className="bg-[#071426] text-white border-2 border-[#D4A853] p-6 rounded-sm space-y-3">
                  <div className="flex items-center justify-between gap-2 border-b border-white/15 pb-3">
                    <h3 className="font-serif-display text-2xl font-semibold text-[#E5C07B]">
                      {selectedHall.name}
                    </h3>
                    <span className="font-mono text-xs bg-[#B81D48] text-white px-2.5 py-1 rounded-sm">
                      {selectedHall.capacity}
                    </span>
                  </div>
                  <p className="text-sm text-[#E2E8F0]">
                    <strong className="text-white">Primary Function:</strong> {selectedHall.purpose}
                  </p>
                  <p className="text-xs font-mono text-[#CBD5E1] pt-1">
                    SPECIFICATIONS: {selectedHall.equipment}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ACADEMIC PARTNERS */}
        <section className="py-14 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <p className="text-center text-xs font-bold uppercase tracking-widest text-[#5A687A] mb-7">
              Institutional Hosts, Technical Co-Sponsors &amp; Patrons
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {ACADEMIC_PARTNERS.map((partner) => (
                <div
                  key={partner.name}
                  className="border border-[#DEDAD0] bg-[#FAF9F6] px-3 py-4 rounded-sm text-center flex flex-col justify-center hover:border-[#071426] transition-colors"
                >
                  <div className="font-serif-display text-sm font-semibold text-[#071426]">
                    {partner.name}
                  </div>
                  <div className="text-[11px] text-[#B81D48] font-medium mt-1">{partner.role}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-[#040C18] text-[#CBD5E1] border-t-2 border-[#D4A853]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="lg:col-span-2 space-y-3">
              <div className="flex items-center gap-3">
                <ConferenceCrest className="w-10 h-10" />
                <div>
                  <div className="font-serif-display text-xl font-semibold text-white">
                    ICRAIE 2020 · Jaipur
                  </div>
                  <div className="text-xs text-[#E5C07B]">{CONFERENCE_META.fullTitle}</div>
                </div>
              </div>
              <p className="text-xs text-[#94A3B8] max-w-md leading-relaxed pt-1">
                All accepted and presented papers submitted to IEEE Xplore Digital Library (Record #50510). Event details from icraie.poornima.org; committees preserved from the previous ICRAIE '25 site.
              </p>
            </div>

            <div className="space-y-2.5 text-xs">
              <h3 className="font-bold text-[#E5C07B] uppercase tracking-wider">Quick Links</h3>
              <ul className="space-y-2">
                <li>
                  <a href="#cfp" className="hover:text-white transition-colors">
                    Call for Papers
                  </a>
                </li>
                <li>
                  <a href="#keynotes" className="hover:text-white transition-colors">
                    Plenary Keynotes
                  </a>
                </li>
                <li>
                  <a href="#program" className="hover:text-white transition-colors">
                    Technical Program
                  </a>
                </li>
                <li>
                  <a href="#registration" className="hover:text-white transition-colors">
                    Delegate Registration
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-2.5 text-xs">
              <h3 className="font-bold text-[#E5C07B] uppercase tracking-wider">Secretariat</h3>
              <p className="inline-flex items-center gap-1.5 text-white">
                <MailIcon className="w-3.5 h-3.5 text-[#E5C07B]" />
                <a href={`mailto:${CONFERENCE_META.contactEmail}`} className="hover:underline">
                  {CONFERENCE_META.contactEmail}
                </a>
              </p>
              <p className="text-[#94A3B8]">
                Poornima College of Engineering, ISI-6, RIICO Institutional Area, Goner Road, Sitapura, Jaipur, Rajasthan – 302022
              </p>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs text-[#94A3B8]">
            <span>© 2020 Poornima College of Engineering · ICRAIE. All rights reserved.</span>
            <span className="font-mono text-[#E5C07B]">{CONFERENCE_META.isbn}</span>
          </div>
        </div>
      </footer>

      <SubmissionModal
        isOpen={submitModalOpen}
        onClose={() => setSubmitModalOpen(false)}
      />
    </div>
  );
}
