"use client";

import Link from "next/link";
import { useState } from "react";
import { CONFERENCE_META } from "../data/conference";
import { ConferenceHeader } from "./ConferenceHeader";
import { SubmissionModal } from "./SubmissionModal";

export function ConferenceShell({ children }: { children: React.ReactNode }) {
  const [modalMode, setModalMode] = useState<"paper" | "register" | null>(null);

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#1c2430]">
      <ConferenceHeader onOpenSubmission={() => setModalMode("paper")} />

      <div className="flex-1">{children}</div>

      <footer className="border-t border-[#d8dee6] bg-[#091b2c] py-10 text-sm text-slate-300">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 md:grid-cols-3">
          <div>
            <div className="font-serif-academic text-lg font-bold text-white">
              {CONFERENCE_META.acronym}
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-400">
              {CONFERENCE_META.fullTitle}. Hosted at ETH Zürich, Switzerland, October 14–16, 2027.
            </p>
          </div>
          <div>
            <div className="font-semibold text-white">Conference Pages</div>
            <ul className="mt-2 grid grid-cols-2 gap-y-1.5 text-xs">
              <li>
                <Link href="/" className="hover:text-white hover:underline">
                  Overview
                </Link>
              </li>
              <li>
                <Link href="/call-for-papers" className="hover:text-white hover:underline">
                  Call for Papers
                </Link>
              </li>
              <li>
                <Link href="/keynotes" className="hover:text-white hover:underline">
                  Keynotes
                </Link>
              </li>
              <li>
                <Link href="/program" className="hover:text-white hover:underline">
                  Technical Program
                </Link>
              </li>
              <li>
                <Link href="/committees" className="hover:text-white hover:underline">
                  Committees
                </Link>
              </li>
              <li>
                <Link href="/registration" className="hover:text-white hover:underline">
                  Registration
                </Link>
              </li>
              <li>
                <Link href="/venue" className="hover:text-white hover:underline">
                  Venue &amp; Travel
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <div className="font-semibold text-white">Conference Secretariat</div>
            <p className="mt-2 text-xs leading-relaxed text-slate-400">
              General inquiries:{" "}
              <a
                href={`mailto:${CONFERENCE_META.secretariatEmail}`}
                className="text-slate-200 underline"
              >
                {CONFERENCE_META.secretariatEmail}
              </a>
              <br />
              Code of Conduct &amp; Accessibility Policy enforced at all conference venues.
            </p>
          </div>
        </div>
        <div className="mx-auto mt-8 max-w-6xl border-t border-slate-800 px-4 pt-6 text-xs text-slate-400 sm:px-6">
          © 2027 ICRAIE Organizing Committee. Dummy academic conference website for demonstration.
        </div>
      </footer>

      <SubmissionModal
        isOpen={modalMode !== null}
        mode={modalMode ?? "paper"}
        onClose={() => setModalMode(null)}
      />
    </div>
  );
}
