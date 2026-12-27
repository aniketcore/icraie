"use client";

import { useState } from "react";
import { PROGRAM_DAYS, type ProgramSession } from "../data/conference";

const TYPE_STYLES: Record<ProgramSession["type"], string> = {
  Plenary: "border-[#8b1e3f] bg-[#8b1e3f]/10 text-[#8b1e3f]",
  Technical: "border-[#0f2942] bg-[#0f2942]/10 text-[#0f2942]",
  Workshop: "border-amber-800 bg-amber-50 text-amber-900",
  Break: "border-slate-300 bg-slate-100 text-slate-600",
  Social: "border-emerald-800 bg-emerald-50 text-emerald-900",
};

export function ProgramSchedule() {
  const [activeDayId, setActiveDayId] = useState(PROGRAM_DAYS[0].id);
  const [typeFilter, setTypeFilter] = useState<string>("All");

  const activeDay = PROGRAM_DAYS.find((d) => d.id === activeDayId) ?? PROGRAM_DAYS[0];
  const filteredSessions =
    typeFilter === "All"
      ? activeDay.sessions
      : activeDay.sessions.filter((s) => s.type === typeFilter);

  return (
    <section id="program" className="border-b border-[#d8dee6] bg-white py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8 flex flex-col justify-between gap-4 border-b border-[#d8dee6] pb-4 md:flex-row md:items-end">
          <div>
            <h2 className="font-serif-academic text-2xl font-bold text-[#0f2942] sm:text-3xl">
              Technical Program
            </h2>
            <p className="mt-2 text-sm text-[#526071] sm:text-base">
              All times are listed in Central European Summer Time (CEST, UTC+2).
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {["All", "Plenary", "Technical", "Workshop"].map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setTypeFilter(filter)}
                className={`cursor-pointer border px-3 py-1 text-xs font-medium transition-colors ${
                  typeFilter === filter
                    ? "border-[#0f2942] bg-[#0f2942] text-white"
                    : "border-[#d8dee6] bg-white text-[#526071] hover:border-[#0f2942] hover:text-[#0f2942]"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Day tabs */}
        <div role="tablist" aria-label="Conference days" className="mb-6 flex flex-wrap border-b border-[#d8dee6]">
          {PROGRAM_DAYS.map((day) => {
            const isSelected = day.id === activeDay.id;
            return (
              <button
                key={day.id}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => setActiveDayId(day.id)}
                className={`cursor-pointer border-b-2 px-5 py-3 text-sm font-semibold transition-colors ${
                  isSelected
                    ? "border-[#8b1e3f] bg-[#f6f7f9] text-[#0f2942]"
                    : "border-transparent text-[#526071] hover:text-[#0f2942]"
                }`}
              >
                {day.label}
              </button>
            );
          })}
        </div>

        {/* Day header */}
        <div className="mb-6 flex flex-col justify-between gap-2 bg-[#f6f7f9] px-4 py-3 sm:flex-row sm:items-center">
          <div className="font-serif-academic text-lg font-semibold text-[#0f2942]">
            {activeDay.date}
          </div>
          <div className="text-sm text-[#526071]">Theme: {activeDay.theme}</div>
        </div>

        {/* Schedule table */}
        <div className="divide-y divide-[#d8dee6] border border-[#d8dee6]">
          {filteredSessions.map((session, idx) => (
            <div
              key={`${activeDay.id}-${idx}`}
              className="grid gap-4 p-4 sm:grid-cols-[150px_1fr] sm:p-5"
            >
              <div className="text-sm font-semibold text-[#0f2942] tabular-nums">
                {session.time}
                <div className="mt-1 text-xs font-normal text-[#526071]">{session.room}</div>
              </div>

              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span
                    className={`inline-block border px-2 py-0.5 text-xs font-medium ${TYPE_STYLES[session.type]}`}
                  >
                    {session.type}
                  </span>
                  <h3 className="font-serif-academic text-base font-bold text-[#1c2430] sm:text-lg">
                    {session.title}
                  </h3>
                </div>

                {session.chair && (
                  <p className="mt-1 text-sm text-[#526071]">Chair / Speaker: {session.chair}</p>
                )}

                {session.papers && session.papers.length > 0 && (
                  <ul className="mt-3 space-y-2 border-t border-[#e5e9f0] pt-3">
                    {session.papers.map((paper) => (
                      <li key={paper.id} className="text-sm">
                        <span className="mr-2 font-mono text-xs font-medium text-[#8b1e3f]">
                          [{paper.id}]
                        </span>
                        <span className="font-medium text-[#1c2430]">{paper.title}</span>
                        <span className="block text-xs text-[#526071] sm:inline sm:before:content-['_—_']">
                          {paper.authors}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
