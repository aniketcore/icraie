import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { pastEvents } from "@/lib/conference";

export const metadata: Metadata = {
  title: "Past Events",
  description: "Archive of previous IEEE ICRAIE conferences.",
};

export default function PastEventsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Archive"
        title="Past Events"
        description="Explore previous editions of the IEEE International Conference on Recent Advances and Innovations in Engineering."
      />

      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-2xs sm:p-8">
        <div className="grid gap-4 sm:grid-cols-2">
          {pastEvents.map((event) => (
            <a
              key={event.label}
              href={event.href}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-between rounded-lg border border-slate-200 bg-white p-5 transition-colors hover:border-brand-700/40 hover:bg-slate-50"
            >
              <div>
                <p className="text-xs font-semibold text-brand-700">{event.year}</p>
                <p className="mt-1 text-base font-semibold text-navy-900 group-hover:text-brand-700">
                  {event.label}
                </p>
              </div>
              <span className="text-sm text-slate-400 group-hover:text-brand-700">&rarr;</span>
            </a>
          ))}
        </div>
      </section>
    </>
  );
}
