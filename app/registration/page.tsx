"use client";

import { useState } from "react";
import { PageBanner } from "../components/PageBanner";
import { SubmissionModal } from "../components/SubmissionModal";
import { REGISTRATION_TIERS } from "../data/conference";

export default function RegistrationPage() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <main>
      <PageBanner
        currentPage="Registration"
        title="Registration & Fee Schedule"
        subtitle="At least one author of each accepted paper must complete a full registration by August 22, 2027 for inclusion in the proceedings."
      />

      <section className="bg-white py-12 sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <p className="text-sm text-[#526071]">
              All fees are quoted in Swiss Francs (CHF), inclusive of 8.1% Swiss VAT.
            </p>
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="cursor-pointer self-start bg-[#8b1e3f] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#6e1631] sm:self-auto"
            >
              Register Online
            </button>
          </div>

          <div className="overflow-x-auto border border-[#d8dee6]">
            <table className="w-full border-collapse text-left text-sm">
              <thead className="border-b border-[#d8dee6] bg-[#f6f7f9] text-xs font-semibold text-[#0f2942]">
                <tr>
                  <th className="px-4 py-3.5">Registration Category</th>
                  <th className="px-4 py-3.5">Early Bird (by Aug 22)</th>
                  <th className="px-4 py-3.5">Standard (by Oct 1)</th>
                  <th className="px-4 py-3.5">On-Site</th>
                  <th className="px-4 py-3.5">Included Benefits</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#d8dee6]">
                {REGISTRATION_TIERS.map((tier) => (
                  <tr key={tier.category} className="hover:bg-[#f6f7f9]/60">
                    <td className="px-4 py-3.5 font-semibold text-[#0f2942]">{tier.category}</td>
                    <td className="px-4 py-3.5 font-semibold text-[#8b1e3f] tabular-nums">
                      {tier.earlyBird}
                    </td>
                    <td className="px-4 py-3.5 text-[#1c2430] tabular-nums">{tier.standard}</td>
                    <td className="px-4 py-3.5 text-[#526071] tabular-nums">{tier.onsite}</td>
                    <td className="px-4 py-3.5 text-[#526071]">{tier.notes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="border border-[#d8dee6] bg-[#f6f7f9] p-5">
              <h2 className="font-serif-academic text-lg font-bold text-[#0f2942]">
                Cancellation &amp; Substitution Policy
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#526071]">
                Written cancellations received on or before September 15, 2027 receive a full
                refund minus a CHF 50 administrative fee. Substitutions of registered delegates
                from the same institution are permitted at no additional charge.
              </p>
            </div>
            <div className="border border-[#d8dee6] bg-[#f6f7f9] p-5">
              <h2 className="font-serif-academic text-lg font-bold text-[#0f2942]">
                Author Registration Requirement
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#526071]">
                Each accepted full or short paper requires one non-student author registration.
                One author registration covers up to two accepted papers by the same author.
              </p>
            </div>
          </div>
        </div>
      </section>

      <SubmissionModal isOpen={modalOpen} mode="register" onClose={() => setModalOpen(false)} />
    </main>
  );
}
