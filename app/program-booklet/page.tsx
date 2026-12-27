import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { siteConfig } from "@/lib/conference";

export const metadata: Metadata = {
  title: "Program Booklet",
  description: "Download or preview the official ICRAIE 2025 program e-booklet.",
};

export default function ProgramBookletPage() {
  return (
    <>
      <PageHeader
        eyebrow="Conference"
        title="Program Booklet"
        description="Official ICRAIE 2025 e-booklet containing program schedules, keynotes, and session listings."
      />

      <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
        <div className="flex flex-col justify-between gap-4 rounded-lg border border-slate-200 bg-slate-50 p-5 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-semibold text-navy-900">
              ICRAIE e-booklet for PUBLIC.pdf
            </p>
            <p className="text-xs text-slate-500">Hosted on Google Drive</p>
          </div>
          <a
            href={siteConfig.links.programBookletView}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center rounded-md bg-navy-900 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-navy-800"
          >
            Open / Download PDF
          </a>
        </div>

        <div className="mt-6 overflow-hidden rounded-lg border border-slate-200 bg-slate-100">
          <iframe
            src={siteConfig.links.programBookletPreview}
            title="ICRAIE 2025 Program Booklet"
            className="h-[680px] w-full"
          />
        </div>
      </section>
    </>
  );
}
