import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "IEEE No-Show Policy",
  description: "IEEE no-show and presentation policy for accepted conference papers.",
};

export default function IeeeNoShowPolicyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Policy"
        title="IEEE No-Show Policy"
        description="Mandatory presentation requirement for papers submitted to IEEE Xplore."
      />

      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-2xs sm:p-8">
        <div className="rounded-lg border border-amber-200 bg-amber-50 p-6 sm:p-8">
          <p className="text-sm leading-7 text-slate-800 sm:text-base">
            Please take note that IEEE enforces a strict no-show policy. If your paper is
            accepted, at least one author or a designated representative{" "}
            <strong>must present the paper at the conference</strong>, either in person or
            online.
          </p>
          <p className="mt-4 text-sm leading-7 text-slate-800 sm:text-base">
            Papers with no-show participants without a valid reason will not be submitted to
            IEEE Xplore, and no refund of paid registration fees may be claimed by the no-show
            author.
          </p>
        </div>
      </section>
    </>
  );
}
