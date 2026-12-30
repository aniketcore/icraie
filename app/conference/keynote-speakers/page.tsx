import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { keynoteSpeakers } from "@/lib/conference";

export const metadata: Metadata = {
  title: "Keynote Speakers",
  description: "Distinguished keynote speakers for ICRAIE 2027.",
};

export default function KeynoteSpeakersPage() {
  return (
    <>
      <PageHeader
        eyebrow="Conference"
        title="Keynote Speakers"
        description="Meet the distinguished academic and industry leaders delivering keynote addresses at ICRAIE 2027."
      />

      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-2xs sm:p-8">
        <div className="space-y-6">
          {keynoteSpeakers.map((speaker) => (
            <article
              key={speaker.name}
              className="rounded-lg border border-slate-200 bg-white p-6 sm:p-8"
            >
              <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                <div className="h-16 w-16 shrink-0 overflow-hidden rounded-full bg-brand-50">
                  <img
                    src={speaker.photo}
                    alt={speaker.name}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <h2 className="text-xl font-bold text-navy-900">{speaker.name}</h2>
                  <p className="mt-1 text-sm font-medium text-slate-700">
                    {speaker.title}, {speaker.affiliation}
                  </p>
                  <p className="mt-2 inline-block rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">
                    {speaker.focus}
                  </p>
                  <p className="mt-4 text-sm leading-7 text-slate-600">{speaker.bio}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
