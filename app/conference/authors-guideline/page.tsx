import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { siteConfig } from "@/lib/conference";

export const metadata: Metadata = {
  title: "Author's Guideline",
  description: "Full paper submission, review, and publication guidelines for ICRAIE 2027.",
};

const rules = [
  "Submit full papers of 4 to a maximum of 6 pages (A4 size) in PDF format via EasyChair (extra pages incur 500 INR / USD 50 per page).",
  "Each paper must be original and unpublished work that has not been submitted elsewhere.",
  "Similarity checked via Turnitin / iThenticate must not exceed 25%. Submissions above 25% will not be processed for review.",
  "All submissions must follow the official IEEE Conference format template (Word or LaTeX).",
  "Every eligible paper undergoes a peer-review process.",
  "If a paper is accepted, at least one author must register and present the paper at the conference.",
];

export default function AuthorsGuidelinePage() {
  return (
    <>
      <PageHeader
        eyebrow="Conference"
        title="Author's Guideline"
        description="Instructions for preparing, submitting, registering, and publishing papers at ICRAIE 2027."
      />

      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-2xs sm:p-8">
        <div className="space-y-10">
          <div>
            <h2 className="text-xl font-bold text-navy-900">
              Full Paper Submission Guidelines
            </h2>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-600">
              {rules.map((rule, index) => (
                <li key={rule} className="flex gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-50 text-xs font-semibold text-brand-700">
                    {index + 1}
                  </span>
                  <span className="pt-0.5">{rule}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={siteConfig.links.paperSubmission}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center rounded-md bg-navy-900 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-navy-800"
              >
                View Call for Papers & Submit
              </a>
              <a
                href={siteConfig.links.ieeeTemplate}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 transition-colors hover:bg-slate-50"
              >
                Download IEEE Paper Template
              </a>
            </div>
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-50 p-6">
            <h2 className="text-lg font-bold text-navy-900">
              Register &amp; Pay the Conference Fee
            </h2>
            <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-600">
              <li>
                Registrations are completed via the portal and track email IDs provided on the{" "}
                <Link href="/registration" className="font-medium text-brand-700 hover:underline">
                  Registration
                </Link>{" "}
                page.
              </li>
              <li>
                Payment (local and international presenters) must be made to the conference
                account prior to registration.
              </li>
              <li>
                IEEE members must submit their IEEE membership ID. Student authors must submit a
                scanned copy of a valid student identification card.
              </li>
            </ul>
          </div>

          <div className="rounded-lg border border-brand-700/20 bg-brand-50 p-6">
            <h2 className="text-lg font-bold text-navy-900">Publication</h2>
            <p className="mt-2 text-sm leading-6 text-slate-700">
              All accepted and presented papers (passed via IEEE PDF eXpress ID: 51050XP) will be submitted to the{" "}
              <strong>IEEE Xplore&reg; Digital Library</strong> and indexed by Scopus, subject
              to meeting IEEE quality review requirements. All previous ICRAIE proceedings are
              indexed in Scopus.
            </p>
            <p className="mt-3 text-xs text-slate-600">
              Please also review the{" "}
              <Link
                href="/more/ieee-no-show-policy"
                className="font-medium text-brand-700 hover:underline"
              >
                IEEE No-Show Policy
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
