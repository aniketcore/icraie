"use client";

import React, { useState } from "react";
import { CloseIcon, CheckIcon, FileTextIcon } from "./Icons";
import { RESEARCH_TRACKS } from "../data/conference";

interface SubmissionModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SubmissionModal({ isOpen, onClose }: SubmissionModalProps) {
  const [submittedId, setSubmittedId] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [email, setEmail] = useState("");
  const [affiliation, setAffiliation] = useState("");
  const [track, setTrack] = useState(RESEARCH_TRACKS[0].id);
  const [paperType, setPaperType] = useState("Full Paper (4–6 pages)");

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const randomNum = Math.floor(1000 + Math.random() * 8999);
    setSubmittedId(`ICRAIE-2020-${randomNum}`);
  };

  const handleResetAndClose = () => {
    setSubmittedId(null);
    setTitle("");
    setAuthor("");
    setEmail("");
    setAffiliation("");
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#091728]/70 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="submission-modal-title"
      onClick={handleResetAndClose}
    >
      <div
        className="w-full max-w-xl bg-white border border-[#D8E0E8] rounded-sm shadow-xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#0F233C] text-white px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <FileTextIcon className="w-5 h-5 text-[#D8B888]" />
            <h3 id="submission-modal-title" className="font-serif-display text-xl font-semibold">
              Manuscript Submission Portal
            </h3>
          </div>
          <button
            type="button"
            onClick={handleResetAndClose}
            className="text-[#CBD5E1] hover:text-white p-1 cursor-pointer"
            aria-label="Close submission modal"
          >
            <CloseIcon className="w-5 h-5" />
          </button>
        </div>

        {submittedId ? (
          <div className="p-6 sm:p-8 text-center space-y-4">
            <div className="mx-auto w-12 h-12 rounded-full bg-[#0F233C]/10 text-[#0F233C] flex items-center justify-center">
              <CheckIcon className="w-6 h-6 text-[#8C1D40]" />
            </div>
            <h4 className="font-serif-display text-2xl font-semibold text-[#0F233C]">
              Manuscript Registered
            </h4>
            <p className="text-sm text-[#374151] max-w-md mx-auto leading-relaxed">
              Your abstract metadata has been logged for double-blind peer review. Please retain your
              assigned manuscript reference for camera-ready correspondence.
            </p>
            <div className="inline-block bg-[#F5F7FA] border border-[#D8E0E8] px-4 py-2 rounded-sm font-mono text-sm font-semibold text-[#8C1D40]">
              {submittedId}
            </div>
            <div className="pt-4">
              <button
                type="button"
                onClick={handleResetAndClose}
                className="rounded-sm bg-[#0F233C] px-6 py-2 text-sm font-medium text-white hover:bg-[#1E3A5F] cursor-pointer"
              >
                Return to Conference Page
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
            <p className="text-xs text-[#5B6776] leading-relaxed">
              Submissions undergo double-blind peer review. Ensure author names and institutional
              identifiers are omitted from the uploaded PDF manuscript.
            </p>

            <div>
              <label htmlFor="ms-title" className="block text-xs font-semibold text-[#0F233C] mb-1">
                Manuscript Title
              </label>
              <input
                id="ms-title"
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Certifiable Visuo-Tactile Policy Synthesis for Dexterous Assembly"
                className="w-full rounded-sm border border-[#D8E0E8] px-3 py-2 text-sm text-[#1A232E] focus:border-[#0F233C]"
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="ms-author" className="block text-xs font-semibold text-[#0F233C] mb-1">
                  Corresponding Author
                </label>
                <input
                  id="ms-author"
                  type="text"
                  required
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  placeholder="Prof. / Dr. Full Name"
                  className="w-full rounded-sm border border-[#D8E0E8] px-3 py-2 text-sm text-[#1A232E] focus:border-[#0F233C]"
                />
              </div>
              <div>
                <label htmlFor="ms-email" className="block text-xs font-semibold text-[#0F233C] mb-1">
                  Institutional Email
                </label>
                <input
                  id="ms-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@university.edu"
                  className="w-full rounded-sm border border-[#D8E0E8] px-3 py-2 text-sm text-[#1A232E] focus:border-[#0F233C]"
                />
              </div>
            </div>

            <div>
              <label htmlFor="ms-affil" className="block text-xs font-semibold text-[#0F233C] mb-1">
                Primary Affiliation
              </label>
              <input
                id="ms-affil"
                type="text"
                required
                value={affiliation}
                onChange={(e) => setAffiliation(e.target.value)}
                placeholder="Department, University / Research Institute"
                className="w-full rounded-sm border border-[#D8E0E8] px-3 py-2 text-sm text-[#1A232E] focus:border-[#0F233C]"
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="ms-track" className="block text-xs font-semibold text-[#0F233C] mb-1">
                  Symposium Track
                </label>
                <select
                  id="ms-track"
                  value={track}
                  onChange={(e) => setTrack(e.target.value)}
                  className="w-full rounded-sm border border-[#D8E0E8] bg-white px-3 py-2 text-sm text-[#1A232E] focus:border-[#0F233C]"
                >
                  {RESEARCH_TRACKS.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.code}: {t.title}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="ms-type" className="block text-xs font-semibold text-[#0F233C] mb-1">
                  Submission Category
                </label>
                <select
                  id="ms-type"
                  value={paperType}
                  onChange={(e) => setPaperType(e.target.value)}
                  className="w-full rounded-sm border border-[#D8E0E8] bg-white px-3 py-2 text-sm text-[#1A232E] focus:border-[#0F233C]"
                >
                  <option>Full Paper (8 pages)</option>
                  <option>Short / Late-Breaking Paper (4 pages)</option>
                  <option>Workshop / Tutorial Proposal</option>
                </select>
              </div>
            </div>

            <div className="pt-3 border-t border-[#E9EEF4] flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={handleResetAndClose}
                className="rounded-sm border border-[#D8E0E8] bg-white px-4 py-2 text-sm font-medium text-[#374151] hover:bg-[#F5F7FA] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-sm bg-[#8C1D40] px-5 py-2 text-sm font-medium text-white hover:bg-[#701532] cursor-pointer"
              >
                Register Manuscript
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
