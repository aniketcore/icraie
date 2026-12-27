"use client";

import { useState, useMemo } from "react";

interface Member {
  name: string;
  affiliation: string;
}

export function TechnicalCommitteeList({ members }: { members: Member[] }) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return members;
    return members.filter(
      (m) =>
        m.name.toLowerCase().includes(q) || m.affiliation.toLowerCase().includes(q),
    );
  }, [members, query]);

  return (
    <div>
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by name, university, or country..."
          className="w-full max-w-md rounded-md border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-700 focus:outline-none focus:ring-2 focus:ring-brand-700/15"
        />
        <p className="text-xs text-slate-500">
          Showing {filtered.length} of {members.length} members
        </p>
      </div>

      {filtered.length === 0 ? (
        <p className="rounded-lg border border-slate-200 bg-slate-50 p-8 text-center text-sm text-slate-600">
          No committee members match &ldquo;{query}&rdquo;.
        </p>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2">
          {filtered.map((member) => (
            <div
              key={`${member.name}-${member.affiliation}`}
              className="rounded-lg border border-slate-200 bg-white p-4"
            >
              <h2 className="text-sm font-semibold text-navy-900">{member.name}</h2>
              <p className="mt-1 text-xs leading-5 text-slate-600">
                {member.affiliation}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
