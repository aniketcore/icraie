"use client";

import React, { useState } from "react";
import { KEYNOTE_SPEAKERS, KeynoteSpeaker } from "../data/conference";
import { SpeakerMonographPlate } from "./ConferenceAssets";
import { CalendarIcon, CloseIcon } from "./Icons";

export function KeynoteSection() {
  const [selectedSpeaker, setSelectedSpeaker] = useState<KeynoteSpeaker | null>(null);

  return (
    <section
      id="keynotes"
      className="py-20 sm:py-24 bg-[#071426] text-white border-y-2 border-[#D4A853] bg-architectural-grid relative overflow-hidden"
    >
      {/* Oversized Editorial Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute right-6 top-6 font-serif-display text-[120px] sm:text-[180px] font-bold leading-none text-white/[0.03] tracking-tighter"
      >
        PLENARY
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 border-b border-white/15 pb-8">
          <div className="max-w-2xl">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#E5C07B] mb-2">
              Poornima College of Engineering · Plenary Series
            </span>
            <h2 className="font-serif-display text-3xl sm:text-5xl font-semibold text-white tracking-tight">
              Distinguished Keynote Lectures
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#CBD5E1] max-w-md leading-relaxed">
            Four distinguished keynote speakers from Poland, Australia, France, and Malaysia
            spanning IoT, cloud computing, high performance computing, and semiconductor engineering.
          </p>
        </div>

        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {KEYNOTE_SPEAKERS.map((speaker) => (
            <article
              key={speaker.id}
              className="group flex flex-col bg-[#0D213F] border border-[#D4A853]/35 hover:border-[#E5C07B] rounded-sm overflow-hidden transition-transform duration-200 hover:-translate-y-1"
            >
              <SpeakerMonographPlate
                initials={speaker.initials}
                institutionCode={speaker.institutionCode}
                photo={speaker.photo}
                accentTone={speaker.accentTone}
                disciplinePattern={speaker.disciplinePattern}
              />

              <div className="p-5 flex-1 flex flex-col">
                <h3 className="font-serif-display text-xl font-semibold text-white leading-snug group-hover:text-[#E5C07B] transition-colors">
                  {speaker.name}
                </h3>
                <p className="mt-1 text-xs font-semibold text-[#E5C07B]">
                  {speaker.affiliation}, {speaker.country}
                </p>
                <p className="mt-1 text-xs text-[#94A3B8]">{speaker.title}</p>

                <div className="mt-4 pt-4 border-t border-white/10 flex-1">
                  <p className="text-sm font-medium text-[#E2E8F0] leading-snug">
                    “{speaker.talkTitle}”
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-white/10 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedSpeaker(speaker)}
                    className="text-xs font-semibold text-[#E5C07B] hover:text-white underline underline-offset-4 cursor-pointer"
                  >
                    Read abstract &amp; biography
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Speaker Abstract & Biography Modal */}
      {selectedSpeaker && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#040C18]/85 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="speaker-modal-title"
          onClick={() => setSelectedSpeaker(null)}
        >
          <div
            className="w-full max-w-2xl bg-[#FAF9F6] text-[#0B1626] border-2 border-[#D4A853] rounded-sm overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[#071426] text-white px-6 py-5 flex items-start justify-between gap-4 border-b border-[#D4A853]/40">
              <div>
                <p className="text-xs text-[#E5C07B] font-semibold uppercase tracking-wider">
                  Plenary Keynote Lecture
                </p>
                <h3 id="speaker-modal-title" className="font-serif-display text-2xl font-semibold mt-1">
                  {selectedSpeaker.name}
                </h3>
                <p className="text-sm text-[#CBD5E1] mt-0.5">
                  {selectedSpeaker.title} · {selectedSpeaker.affiliation} ({selectedSpeaker.country})
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedSpeaker(null)}
                className="text-[#CBD5E1] hover:text-white p-1 cursor-pointer"
                aria-label="Close speaker details"
              >
                <CloseIcon className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-5 max-h-[75vh] overflow-y-auto">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#B81D48] bg-[#B81D48]/10 border border-[#B81D48]/25 px-3 py-2 rounded-sm">
                <CalendarIcon className="w-4 h-4 shrink-0" />
                <span>{selectedSpeaker.scheduledSlot}</span>
              </div>

              <div>
                <h4 className="font-serif-display text-xl font-semibold text-[#071426]">
                  {selectedSpeaker.talkTitle}
                </h4>
                <p className="mt-2.5 text-sm text-[#2C3A4B] leading-relaxed">
                  {selectedSpeaker.abstract}
                </p>
              </div>

              <div className="pt-4 border-t border-[#DEDAD0]">
                <h4 className="text-xs font-semibold text-[#071426] uppercase tracking-wider">
                  Speaker Biography
                </h4>
                <p className="mt-2 text-sm text-[#2C3A4B] leading-relaxed">
                  {selectedSpeaker.biography}
                </p>
              </div>
            </div>

            <div className="bg-[#F1EFE9] px-6 py-3 border-t border-[#DEDAD0] flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedSpeaker(null)}
                className="rounded-sm bg-[#071426] px-5 py-1.5 text-sm font-medium text-white hover:bg-[#0D213F] cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
