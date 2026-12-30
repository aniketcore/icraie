import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Schedule",
  description: "Three-day program overview for ICRAIE 2027.",
};

const days = [
  {
    day: "Days 1–2",
    date: "1 – 2 December 2027",
    note: "Main conference plenary keynotes (Prof. Maria Ganzha, Prof. Rajkumar Buyya, Prof. Paweł Gepner, Mr. Kamarul Sahrin Said), oral track sessions (15 min + 3–5 min Q&A), and A3 poster presentations across CS/IT, ECE, and EE.",
  },
  {
    day: "Day 3 (Workshops)",
    date: "3 December 2027",
    note: "All one-day workshops (6–7 hours) run in parallel on 3 December 2027 alongside half-day/full-day tutorials (Big Data, SDN/NFV, Smart City, Smart Grid, Renewable Energy, Hardware Security, and more).",
  },
];

export default function SchedulePage() {
  return (
    <>
      <PageHeader
        eyebrow="Conference"
        title="Schedule"
        description="Overview of the three-day conference program from 1 to 3 December 2027."
      />

      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-2xs sm:p-8">
        <div className="space-y-6">
          {days.map((item) => (
            <div
              key={item.day}
              className="rounded-lg border border-slate-200 bg-white p-6"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-100 pb-3">
                <h2 className="text-xl font-bold text-navy-900">{item.day}</h2>
                <span className="text-sm font-medium text-brand-700">{item.date}</span>
              </div>
              <p className="mt-4 text-sm leading-6 text-slate-600">{item.note}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-lg border border-slate-200 bg-slate-50 p-6">
          <h3 className="text-base font-semibold text-navy-900">Full Program Booklet</h3>
          <p className="mt-1 text-sm text-slate-600">
            For the complete published schedule, paper IDs, and room assignments, view the
            conference e-booklet.
          </p>
          <Link
            href="/program-booklet"
            className="mt-4 inline-flex items-center rounded-md bg-navy-900 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-navy-800"
          >
            Open Program Booklet
          </Link>
        </div>
      </section>
    </>
  );
}
