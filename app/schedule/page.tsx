import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Schedule",
  description: "Two-day program schedule for ICRAIE 2025.",
};

const days = [
  {
    day: "Day 1",
    date: "23 August 2025",
    note: "Detailed Day 1 session timetable was embedded as an image on the previous site. Add finalized opening ceremony, keynote, and parallel track slots here.",
  },
  {
    day: "Day 2",
    date: "24 August 2025",
    note: "Detailed Day 2 session timetable was embedded as an image on the previous site. Add finalized keynote, technical sessions, and closing ceremony slots here.",
  },
];

export default function SchedulePage() {
  return (
    <>
      <PageHeader
        eyebrow="Conference"
        title="Schedule"
        description="Overview of the two-day conference program on 23 and 24 August 2025."
      />

      <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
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
