"use client";

import { useState } from "react";
import { PageBanner } from "../components/PageBanner";
import { SubmissionModal } from "../components/SubmissionModal";
import { CONFERENCE_META, IMPORTANT_DATES, TRACKS } from "../data/conference";

export default function CallForPapersPage() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <main>
      <PageBanner
        currentPage="Call for Papers"
        title="Call for Papers & Technical Tracks"
        subtitle="Original, unpublished manuscripts are solicited across six thematic tracks. All accepted full papers undergo double-blind peer review and appear in the open-access proceedings."
      />

      <section className="border-b border-[#d8dee6] bg-white py-12 sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {TRACKS.map((track) => (
              <article
                key={track.code}
                className="flex flex-col justify-between border border-[#d8dee6] bg-white p-5"
              >
                <div>
                  <div className="text-xs font-semibold text-[#8b1e3f]">{track.code}</div>
                  <h2 className="mt-1 font-serif-academic text-lg font-bold text-[#0f2942]">
                    {track.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#526071]">
                    {track.description}
                  </p>
                  <ul className="mt-3 space-y-1 border-t border-[#e5e9f0] pt-3 text-xs text-[#1c2430]">
                    {track.topics.map((topic) => (
                      <li key={topic} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1 w-1 shrink-0 bg-[#0f2942]" />
                        <span>{topic}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-4 border-t border-[#e5e9f0] pt-3 text-xs text-[#526071]">
                  <span className="font-semibold text-[#0f2942]">Track Chairs:</span>{" "}
                  {track.chairs}
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 grid gap-6 border border-[#d8dee6] bg-[#f6f7f9] p-6 md:grid-cols-3">
            <div>
              <h3 className="font-serif-academic text-base font-bold text-[#0f2942]">
                Submission Categories
              </h3>
              <p className="mt-1.5 text-sm text-[#526071]">
                Full Research Papers (up to 10 pages + references), Short Position Papers (up to 5
                pages), and Doctoral Consortium Abstracts (2 pages).
              </p>
            </div>
            <div>
              <h3 className="font-serif-academic text-base font-bold text-[#0f2942]">
                Double-Blind Review
              </h3>
              <p className="mt-1.5 text-sm text-[#526071]">
                Submissions must omit author names, affiliations, and identifying repository links.
                Artifact evaluation is optional and conducted post-acceptance.
              </p>
            </div>
            <div className="flex flex-col justify-between">
              <div>
                <h3 className="font-serif-academic text-base font-bold text-[#0f2942]">
                  Author Kit &amp; Portal
                </h3>
                <p className="mt-1.5 text-sm text-[#526071]">
                  Submissions are managed via the {CONFERENCE_META.submissionSystem}.
                </p>
              </div>
              <div className="mt-3">
                <button
                  type="button"
                  onClick={() => setModalOpen(true)}
                  className="cursor-pointer bg-[#8b1e3f] px-4 py-2 text-xs font-semibold text-white hover:bg-[#6e1631]"
                >
                  Open Submission Portal
                </button>
              </div>
            </div>
          </div>

          <div className="mt-10 border border-[#d8dee6] bg-white p-6">
            <h3 className="font-serif-academic text-lg font-bold text-[#0f2942]">
              Submission Schedule (23:59 AoE)
            </h3>
            <dl className="mt-4 grid gap-4 sm:grid-cols-3">
              {IMPORTANT_DATES.slice(0, 3).map((item) => (
                <div key={item.label} className="border-l-2 border-[#0f2942] pl-3">
                  <dt className="text-xs text-[#526071]">{item.label}</dt>
                  <dd className="mt-0.5 text-sm font-semibold text-[#0f2942] tabular-nums">
                    {item.date}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <SubmissionModal isOpen={modalOpen} mode="paper" onClose={() => setModalOpen(false)} />
    </main>
  );
}
