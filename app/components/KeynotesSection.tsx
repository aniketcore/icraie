"use client";

import { useState } from "react";
import { KEYNOTE_SPEAKERS } from "../data/conference";

export function KeynotesSection() {
  const [openAbstractId, setOpenAbstractId] = useState<string | null>("lindqvist");

  return (
    <section id="keynotes" className="border-b border-[#d8dee6] bg-[#f6f7f9] py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8 border-b border-[#d8dee6] pb-4">
          <h2 className="font-serif-academic text-2xl font-bold text-[#0f2942] sm:text-3xl">
            Keynote Speakers
          </h2>
          <p className="mt-2 max-w-3xl text-sm text-[#526071] sm:text-base">
            Plenary lectures are held in Auditorium G3 and are open to all registered conference
            and workshop attendees.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {KEYNOTE_SPEAKERS.map((speaker) => {
            const isOpen = openAbstractId === speaker.id;
            return (
              <article
                key={speaker.id}
                className="flex flex-col justify-between border border-[#d8dee6] bg-white p-6"
              >
                <div>
                  <div className="flex items-start gap-4">
                    <div
                      aria-hidden="true"
                      className="flex h-14 w-14 shrink-0 items-center justify-center border border-[#0f2942] bg-[#0f2942] font-serif-academic text-lg font-semibold text-white"
                    >
                      {speaker.initials}
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-serif-academic text-xl font-bold text-[#0f2942]">
                        {speaker.name}
                      </h3>
                      <p className="text-sm font-medium text-[#1c2430]">{speaker.title}</p>
                      <p className="text-sm text-[#526071]">
                        {speaker.affiliation}, {speaker.country}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 border-t border-[#e5e9f0] pt-4">
                    <div className="text-xs font-medium text-[#8b1e3f] tabular-nums">
                      {speaker.dayTime}
                    </div>
                    <h4 className="mt-1 font-serif-academic text-base font-semibold text-[#1c2430]">
                      “{speaker.talkTitle}”
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[#526071]">{speaker.bio}</p>
                  </div>

                  {isOpen && (
                    <div className="mt-4 border-l-2 border-[#0f2942] bg-[#f6f7f9] p-3.5 text-sm leading-relaxed text-[#1c2430]">
                      <span className="font-semibold text-[#0f2942]">Talk Abstract: </span>
                      {speaker.abstract}
                    </div>
                  )}
                </div>

                <div className="mt-4 pt-2">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenAbstractId(isOpen ? null : speaker.id)}
                    className="cursor-pointer text-sm font-medium text-[#0f2942] underline underline-offset-4 hover:text-[#8b1e3f]"
                  >
                    {isOpen ? "Hide abstract" : "Read talk abstract"}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
