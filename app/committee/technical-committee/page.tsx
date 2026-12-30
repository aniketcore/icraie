import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { TechnicalCommitteeList } from "@/components/TechnicalCommitteeList";
import { technicalCommittee } from "@/lib/conference";

export const metadata: Metadata = {
  title: "Technical Committee",
  description: "Technical Program Committee members for ICRAIE 2025.",
};

export default function TechnicalCommitteePage() {
  return (
    <>
      <PageHeader
        eyebrow="Committee"
        title="Technical Committee"
        description="International researchers and reviewers overseeing the peer-review process for ICRAIE 2025."
      />

      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-2xs sm:p-8">
        <TechnicalCommitteeList members={technicalCommittee} />
      </section>
    </>
  );
}
