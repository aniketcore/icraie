"use client";

import React, { useState, useMemo } from "react";
import { SCHEDULE_DAYS } from "../data/conference";
import { ClockIcon, MapPinIcon, SearchIcon } from "./Icons";

const TRACK_FILTERS = ["All", "Track I", "Track II", "Track III", "Track IV"];

export function ProgramScheduleSection() {
  const [activeDayId, setActiveDayId] = useState(SCHEDULE_DAYS[0].id);
  const [trackFilter, setTrackFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedPaperId, setExpandedPaperId] = useState<string | null>(null);

  const activeDay = useMemo(
    () => SCHEDULE_DAYS.find((d) => d.id === activeDayId) ?? SCHEDULE_DAYS[0],
    [activeDayId]
  );

  const filteredSessions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return activeDay.sessions.filter((session) => {
      const matchesTrack =
        trackFilter === "All" || session.track === trackFilter || session.type === "Plenary";
      if (!matchesTrack) return false;
      if (!q) return true;
      const inTitle = session.title.toLowerCase().includes(q);
      const inRoom = session.room.toLowerCase().includes(q);
      const inPapers = session.papers?.some(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.authors.toLowerCase().includes(q) ||
          p.id.toLowerCase().includes(q)
      );
      return inTitle || inRoom || Boolean(inPapers);
    });
  }, [activeDay, trackFilter, searchQuery]);

  return (
    <section id="program" className="py-20 sm:py-24 bg-[#FAF9F6] bg-light-grid">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#B81D48] mb-2">
              October 14–17, 2027 · ETH Hönggerberg
            </span>
            <h2 className="font-serif-display text-3xl sm:text-5xl font-semibold text-[#0B1626] tracking-tight">
              Technical Program &amp; Timetable
            </h2>
            <p className="mt-3 text-base text-[#2C3A4B] leading-relaxed">
              Four days of plenary addresses, peer-reviewed paper sessions, and live demonstrations.
              Select any manuscript ID to inspect its peer-review summary.
            </p>
          </div>

          <div className="relative w-full lg:w-80">
            <SearchIcon className="w-4 h-4 text-[#5A687A] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search papers, authors, or rooms..."
              aria-label="Filter conference schedule"
              className="w-full rounded-sm border-2 border-[#DEDAD0] bg-white pl-10 pr-3 py-2.5 text-sm text-[#0B1626] placeholder:text-[#5A687A] focus:border-[#071426]"
            />
          </div>
        </div>

        {/* Day Tabs & Track Filters */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Conference Days">
            {SCHEDULE_DAYS.map((day) => {
              const isActive = day.id === activeDayId;
              return (
                <button
                  key={day.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveDayId(day.id)}
                  className={`px-4 py-2.5 text-sm font-semibold rounded-sm border-2 transition-colors cursor-pointer ${
                    isActive
                      ? "bg-[#071426] text-[#E5C07B] border-[#071426]"
                      : "bg-white text-[#2C3A4B] border-[#DEDAD0] hover:border-[#071426]"
                  }`}
                >
                  {day.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs font-semibold text-[#5A687A] mr-1">Track:</span>
            {TRACK_FILTERS.map((track) => {
              const active = trackFilter === track;
              return (
                <button
                  key={track}
                  type="button"
                  onClick={() => setTrackFilter(track)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-sm border transition-colors cursor-pointer ${
                    active
                      ? "bg-[#B81D48] text-white border-[#B81D48]"
                      : "bg-white text-[#2C3A4B] border-[#DEDAD0] hover:border-[#B81D48]"
                  }`}
                >
                  {track}
                </button>
              );
            })}
          </div>
        </div>

        {/* Day Header Banner */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 bg-[#071426] text-white px-6 py-4 rounded-sm border-l-4 border-[#D4A853]">
          <div>
            <h3 className="font-serif-display text-xl sm:text-2xl font-semibold text-white">
              {activeDay.date}
            </h3>
            <p className="text-sm text-[#E5C07B]">{activeDay.theme}</p>
          </div>
          <span className="text-xs font-mono text-[#CBD5E1] bg-[#0D213F] border border-white/15 px-3 py-1 rounded-sm">
            CEST (UTC+2)
          </span>
        </div>

        {/* Sessions List */}
        {filteredSessions.length === 0 ? (
          <div className="border-2 border-dashed border-[#DEDAD0] bg-white p-10 text-center rounded-sm">
            <p className="text-sm text-[#2C3A4B]">
              No sessions match your current filter. Clear the search query or select “All” tracks.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredSessions.map((session, idx) => (
              <div
                key={`${activeDay.id}-${idx}`}
                className={`p-6 bg-white border border-[#DEDAD0] rounded-sm transition-colors hover:border-[#071426] ${
                  session.type === "Plenary"
                    ? "border-l-4 border-l-[#D4A853]"
                    : session.type === "Technical Session"
                    ? "border-l-4 border-l-[#B81D48]"
                    : "border-l-4 border-l-[#071426]"
                }`}
              >
                <div className="flex flex-col md:flex-row md:items-start gap-4 md:gap-8">
                  <div className="md:w-48 shrink-0">
                    <div className="inline-flex items-center gap-1.5 text-sm font-bold text-[#071426]">
                      <ClockIcon className="w-4 h-4 text-[#B81D48]" />
                      <span>{session.time}</span>
                    </div>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      <span
                        className={`inline-block text-[11px] font-semibold px-2.5 py-0.5 rounded-sm ${
                          session.type === "Plenary"
                            ? "bg-[#071426] text-[#E5C07B]"
                            : session.type === "Technical Session"
                            ? "bg-[#B81D48] text-white"
                            : "bg-[#F1EFE9] text-[#2C3A4B] border border-[#DEDAD0]"
                        }`}
                      >
                        {session.type}
                      </span>
                      {session.track && (
                        <span className="inline-block text-[11px] font-semibold px-2.5 py-0.5 rounded-sm bg-[#F1EFE9] text-[#071426] border border-[#DEDAD0]">
                          {session.track}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex-1 min-w-0">
                    <h4 className="font-serif-display text-xl font-semibold text-[#0B1626]">
                      {session.title}
                    </h4>
                    <div className="mt-1.5 flex flex-wrap items-center gap-x-5 gap-y-1 text-xs font-medium text-[#5A687A]">
                      <span className="inline-flex items-center gap-1.5 text-[#071426]">
                        <MapPinIcon className="w-3.5 h-3.5 text-[#B81D48]" />
                        {session.room}
                      </span>
                      {session.chair && <span>Chair: {session.chair}</span>}
                    </div>

                    {session.papers && session.papers.length > 0 && (
                      <ul className="mt-4 space-y-3 border-t border-[#DEDAD0] pt-4">
                        {session.papers.map((paper) => {
                          const isExpanded = expandedPaperId === paper.id;
                          return (
                            <li key={paper.id} className="text-sm">
                              <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3">
                                <button
                                  type="button"
                                  onClick={() =>
                                    setExpandedPaperId(isExpanded ? null : paper.id)
                                  }
                                  className="font-mono text-xs font-semibold text-[#B81D48] bg-[#B81D48]/10 hover:bg-[#B81D48] hover:text-white px-2 py-0.5 rounded-sm shrink-0 self-start transition-colors cursor-pointer"
                                >
                                  {paper.id} {isExpanded ? "−" : "+"}
                                </button>
                                <div>
                                  <span className="font-semibold text-[#0B1626]">{paper.title}</span>
                                  <span className="block text-xs text-[#5A687A] mt-0.5">
                                    {paper.authors}
                                  </span>
                                </div>
                              </div>
                              {isExpanded && (
                                <div className="mt-2.5 ml-0 sm:ml-24 bg-[#FAF9F6] border-l-2 border-[#D4A853] px-4 py-3 text-xs text-[#2C3A4B] leading-relaxed">
                                  <span className="font-bold text-[#071426] uppercase tracking-wider block mb-1">
                                    Archival Manuscript Summary · Oral Presentation (15 min + 5 min Q&amp;A)
                                  </span>
                                  Peer-reviewed full paper accepted for the ICRAIE 2027 proceedings.
                                  Hardware validation datasets and reproducible benchmark scripts are
                                  archived in the IEEE Xplore companion repository under{" "}
                                  <span className="font-mono font-semibold text-[#B81D48]">
                                    {paper.id}
                                  </span>
                                  .
                                </div>
                              )}
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
