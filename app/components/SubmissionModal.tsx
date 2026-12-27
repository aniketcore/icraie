"use client";

import { useState } from "react";
import { TRACKS } from "../data/conference";

export function SubmissionModal({
  isOpen,
  mode,
  onClose,
}: {
  isOpen: boolean;
  mode: "paper" | "register";
  onClose: () => void;
}) {
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4"
    >
      <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto border border-[#d8dee6] bg-white p-6 shadow-xl">
        <div className="flex items-start justify-between gap-4 border-b border-[#d8dee6] pb-3">
          <div>
            <h3 id="modal-title" className="font-serif-academic text-xl font-bold text-[#0f2942]">
              {mode === "paper"
                ? "ICRAIE 2027 Paper Submission Portal"
                : "ICRAIE 2027 Delegate Registration"}
            </h3>
            <p className="mt-0.5 text-xs text-[#526071]">
              Demo preview — all data is placeholder for conference evaluation.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              onClose();
            }}
            className="cursor-pointer border border-[#d8dee6] px-2.5 py-1 text-xs font-medium text-[#526071] hover:text-[#0f2942]"
          >
            Close
          </button>
        </div>

        {submitted ? (
          <div className="py-6">
            <div className="border-l-4 border-emerald-700 bg-emerald-50 p-4 text-sm text-emerald-950">
              <p className="font-semibold">
                {mode === "paper"
                  ? "Dummy submission recorded (Ref: ICRAIE-2027-0194)"
                  : "Dummy registration recorded (Ref: REG-2027-4821)"}
              </p>
              <p className="mt-1 text-emerald-900">
                In a live deployment, this action redirects to the EasyChair / OpenReview
                manuscript portal or the ETH Zürich payment gateway.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                onClose();
              }}
              className="mt-5 cursor-pointer bg-[#0f2942] px-4 py-2 text-sm font-medium text-white hover:bg-[#091b2c]"
            >
              Return to conference page
            </button>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
            className="mt-4 space-y-4"
          >
            <div>
              <label className="block text-xs font-semibold text-[#0f2942]">
                {mode === "paper" ? "Corresponding Author Name" : "Full Name (for Badge)"}
              </label>
              <input
                required
                type="text"
                placeholder="Dr. Ada Lovelace"
                className="mt-1 w-full border border-[#d8dee6] px-3 py-2 text-sm focus:border-[#0f2942] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#0f2942]">
                Institutional Email
              </label>
              <input
                required
                type="email"
                placeholder="a.lovelace@university.edu"
                className="mt-1 w-full border border-[#d8dee6] px-3 py-2 text-sm focus:border-[#0f2942] focus:outline-none"
              />
            </div>

            {mode === "paper" ? (
              <>
                <div>
                  <label className="block text-xs font-semibold text-[#0f2942]">
                    Target Research Track
                  </label>
                  <select className="mt-1 w-full border border-[#d8dee6] bg-white px-3 py-2 text-sm focus:border-[#0f2942] focus:outline-none">
                    {TRACKS.map((t) => (
                      <option key={t.code} value={t.code}>
                        {t.code}: {t.title}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#0f2942]">
                    Manuscript Title
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="Compositional Bounds for Verifiable Control"
                    className="mt-1 w-full border border-[#d8dee6] px-3 py-2 text-sm focus:border-[#0f2942] focus:outline-none"
                  />
                </div>
              </>
            ) : (
              <div>
                <label className="block text-xs font-semibold text-[#0f2942]">
                  Registration Category
                </label>
                <select className="mt-1 w-full border border-[#d8dee6] bg-white px-3 py-2 text-sm focus:border-[#0f2942] focus:outline-none">
                  <option>Regular Author / Partner Society Member (CHF 580 Early Bird)</option>
                  <option>Regular Non-Member (CHF 680 Early Bird)</option>
                  <option>Full-Time Student / Doctoral Consortium (CHF 310 Early Bird)</option>
                  <option>Workshop-Only Pass (CHF 210 Early Bird)</option>
                </select>
              </div>
            )}

            <div className="flex items-center justify-end gap-3 border-t border-[#d8dee6] pt-4">
              <button
                type="button"
                onClick={onClose}
                className="cursor-pointer border border-[#d8dee6] px-4 py-2 text-sm font-medium text-[#526071] hover:text-[#1c2430]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="cursor-pointer bg-[#8b1e3f] px-4 py-2 text-sm font-medium text-white hover:bg-[#6e1631]"
              >
                {mode === "paper" ? "Preview Abstract Submission" : "Preview Registration"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
