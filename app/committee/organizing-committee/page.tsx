import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { organizingCommittee } from "@/lib/conference";

export const metadata: Metadata = {
  title: "Organizing Committee",
  description: "Organizing Committee roles and members for ICRAIE 2025.",
};

export default function OrganizingCommitteePage() {
  return (
    <>
      <PageHeader
        eyebrow="Committee"
        title="Organizing Committee"
        description="Committee members responsible for planning and hosting ICRAIE 2025."
      />

      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-2xs sm:p-8">
        <div className="divide-y divide-slate-200 overflow-hidden rounded-lg border border-slate-200 bg-white">
          {organizingCommittee.map((group) => (
            <div
              key={group.role}
              className="grid gap-3 p-5 sm:grid-cols-3 sm:gap-6 sm:p-6"
            >
              <h2 className="text-sm font-semibold text-brand-700">{group.role}</h2>
              <ul className="space-y-1.5 text-sm text-slate-800 sm:col-span-2">
                {group.members.map((name) => (
                  <li key={name}>{name}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
