import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { siteConfig } from "@/lib/conference";

export const metadata: Metadata = {
  title: "Program Booklet",
  description: "Reference link for the ICRAIE 2027 conference website.",
};

export default function ProgramBookletPage() {
  return (
    <>
      <PageHeader
        eyebrow="Conference"
        title="Program Booklet"
        description="Access the official ICRAIE 2027 conference information portal hosted by Poornima College of Engineering."
      />

      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-2xs sm:p-8">
        <div className="flex flex-col justify-between gap-4 rounded-lg border border-slate-200 bg-slate-50 p-5 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-semibold text-navy-900">
              icraie.poornima.org (ICRAIE 2027)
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
            title="ICRAIE 2027 Conference Website"
            className="h-[680px] w-full"
          />
        </div>
      </section>
    </>
  );
}
