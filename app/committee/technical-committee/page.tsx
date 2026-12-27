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

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <TechnicalCommitteeList members={technicalCommittee} />
      </section>
    </>
  );
}
