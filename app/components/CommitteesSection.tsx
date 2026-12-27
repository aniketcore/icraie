"use client";

import { useState } from "react";
import { COMMITTEE_MEMBERS, type CommitteeMember } from "../data/conference";

type GroupFilter = "All" | CommitteeMember["group"];

export function CommitteesSection() {
  const [group, setGroup] = useState<GroupFilter>("All");
  const [query, setQuery] = useState("");

  const filtered = COMMITTEE_MEMBERS.filter((member) => {
    const matchesGroup = group === "All" || member.group === group;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      member.name.toLowerCase().includes(q) ||
      member.affiliation.toLowerCase().includes(q) ||
      member.role.toLowerCase().includes(q) ||
      member.country.toLowerCase().includes(q);
    return matchesGroup && matchesQuery;
  });

  return (
    <section id="committees" className="border-b border-[#d8dee6] bg-[#f6f7f9] py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8 border-b border-[#d8dee6] pb-4">
          <h2 className="font-serif-academic text-2xl font-bold text-[#0f2942] sm:text-3xl">
            Organizing &amp; Program Committees
          </h2>
          <p className="mt-2 max-w-3xl text-sm text-[#526071] sm:text-base">
            ICRAIE 2027 is guided by an international steering board, organizing chairs, and
            track program chairs representing 14 institutions.
          </p>
        </div>

        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex flex-wrap gap-2">
            {(["All", "Organizing", "Program", "Steering"] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setGroup(tab)}
                className={`cursor-pointer border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  group === tab
                    ? "border-[#0f2942] bg-[#0f2942] text-white"
                    : "border-[#d8dee6] bg-white text-[#1c2430] hover:border-[#0f2942]"
                }`}
              >
                {tab === "All" ? "All Members" : `${tab} Committee`}
              </button>
            ))}
          </div>

          <div className="w-full sm:w-64">
            <label htmlFor="committee-search" className="sr-only">
              Filter committee members
            </label>
            <input
              id="committee-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter by name or institution..."
              className="w-full border border-[#d8dee6] bg-white px-3 py-1.5 text-sm text-[#1c2430] placeholder:text-[#526071] focus:border-[#0f2942] focus:outline-none"
            />
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="border border-[#d8dee6] bg-white p-6 text-center text-sm text-[#526071]">
            No committee members match “{query}”. Clear the search filter to view all members.
          </div>
        ) : (
          <div className="grid gap-px border border-[#d8dee6] bg-[#d8dee6] sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((member) => (
              <div key={`${member.name}-${member.role}`} className="bg-white p-4">
                <div className="text-xs font-medium text-[#8b1e3f]">{member.role}</div>
                <div className="mt-1 font-serif-academic text-base font-bold text-[#0f2942]">
                  {member.name}
                </div>
                <div className="mt-0.5 text-sm text-[#526071]">
                  {member.affiliation}, {member.country}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
