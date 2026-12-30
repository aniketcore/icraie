import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { advisoryCommittee } from "@/lib/conference";

export const metadata: Metadata = {
  title: "Advisory Committee",
  description: "Advisory Committee members for ICRAIE 2025.",
};

export default function AdvisoryCommitteePage() {
  return (
    <>
      <PageHeader
        eyebrow="Committee"
        title="Advisory Committee"
        description="Senior academic advisors guiding the strategic direction of ICRAIE 2025."
      />

      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-2xs sm:p-8">
        <div className="grid gap-4 sm:grid-cols-2">
          {advisoryCommittee.map((member) => (
            <div
              key={member.name}
              className="rounded-lg border border-slate-200 bg-white p-5"
            >
              <h2 className="text-sm font-semibold text-navy-900">{member.name}</h2>
              <p className="mt-1 text-sm text-slate-600">{member.affiliation}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
