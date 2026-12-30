import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { siteConfig } from "@/lib/conference";

export const metadata: Metadata = {
  title: "Final Manuscript Submission",
  description: "Camera-ready manuscript preparation checklist for accepted ICRAIE 2027 papers.",
};

const steps = [
  {
    title: "Revise your paper",
    body: "Address all suggestions and corrections highlighted by the peer reviewers thoroughly before preparing your camera-ready version.",
  },
  {
    title: "Check page limit",
    body: "The final paper must be no more than 6 pages in A4 size, including all figures, tables, and references.",
  },
  {
    title: "Use the official IEEE template",
    body: "Format your manuscript using the official IEEE Conference Word or LaTeX template. Using any other template may result in exclusion from IEEE Xplore.",
  },
];

export default function FinalManuscriptSubmissionPage() {
  return (
    <>
      <PageHeader
        eyebrow="Conference"
        title="Final Manuscript Submission"
        description="Guidelines for preparing and submitting the camera-ready version of accepted papers."
      />

      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-2xs sm:p-8">
        <div className="space-y-4">
          {steps.map((step, index) => (
            <div
              key={step.title}
              className="rounded-lg border border-slate-200 bg-white p-6"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-brand-700">
                Step {index + 1}
              </p>
              <h2 className="mt-1 text-lg font-semibold text-navy-900">{step.title}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">{step.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={siteConfig.links.ieeeTemplate}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center rounded-md bg-navy-900 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-navy-800"
          >
            Download IEEE Template (Word / LaTeX)
          </a>
          <Link
            href="/conference/authors-guideline"
            className="inline-flex items-center rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 transition-colors hover:bg-slate-50"
          >
            Back to Author&apos;s Guideline
          </Link>
        </div>

        <p className="mt-8 text-xs text-slate-500">
          Camera-ready paper submission deadline: <strong>30 October 2027</strong> (PDF eXpress Conference ID: <strong>51050XP</strong>).
        </p>
      </section>
    </>
  );
}
