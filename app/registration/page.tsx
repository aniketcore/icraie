import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { registrationNotes, siteConfig } from "@/lib/conference";

export const metadata: Metadata = {
  title: "Registration",
  description: "Registration fees, policies, and submission details for ICRAIE 2027.",
};

export default function RegistrationPage() {
  return (
    <>
      <PageHeader
        eyebrow="Attendance"
        title="Registration"
        description="Important fee policies and registration details for authors and participants."
      />

      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-2xs sm:p-8">
        <div className="rounded-lg border border-dashed border-slate-300 bg-slate-50 p-6">
          <h2 className="text-lg font-bold text-navy-900">Registration Fee Schedule</h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            Full Conference / Main Conference / Workshop packages are listed below in both USD (International) and INR (Indian) across IEEE Member, Non-Member, and Attendee categories, sourced from icraie.poornima.org/Registration.html.
          </p>
        </div>

        <div className="mt-8 rounded-lg border border-slate-200 bg-white p-6">
          <h2 className="text-lg font-bold text-navy-900">Details of Registration Fees</h2>
          <ul className="mt-4 space-y-2.5 text-sm leading-6 text-slate-600">
            {registrationNotes.map((note) => (
              <li key={note} className="flex gap-2.5">
                <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-700" />
                <span>{note}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href={siteConfig.links.registrationPortal}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center rounded-md bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-800"
          >
            Proceed to Registration Portal
          </a>
          <Link
            href="/contact-us"
            className="inline-flex items-center rounded-md border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-800 transition-colors hover:bg-slate-50"
          >
            Contact Secretariat
          </Link>
        </div>

        <p className="mt-6 text-xs text-slate-500">
          Last date of registration: <strong>15 November 2027</strong>. Please review the{" "}
          <Link
            href="/more/ieee-no-show-policy"
            className="text-brand-700 hover:underline"
          >
            IEEE No-Show Policy
          </Link>{" "}
          before completing payment.
        </p>
      </section>
    </>
  );
}
