import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { siteConfig, venueInfo } from "@/lib/conference";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with the ICRAIE 2027 organizing committee.",
};

export default function ContactUsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Get in Touch"
        title="Contact Us"
        description="Have questions about submissions, registration, sponsorship, or attendance? Reach out to our secretariat."
      />

      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-2xs sm:p-8">
        <div className="grid gap-6 sm:grid-cols-2">
          <div className="rounded-lg border border-slate-200 bg-white p-6">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-brand-700">
              Email
            </h2>
            <p className="mt-3 text-base font-semibold text-navy-900">
              <a href={`mailto:${siteConfig.email}`} className="hover:text-brand-700 hover:underline">
                {siteConfig.email}
              </a>
            </p>
            <p className="mt-2 text-sm text-slate-600">
              Dr. Mahesh Bundele (+91-9828999440) · Track chairs: Dr. Ajay Khunteta (icraie.cse@poornima.org, +91-9828596101) & Dr. Surendra Yadav (icraie.ee@poornima.org, +91-9314178386).
            </p>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white p-6">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-brand-700">
              Conference Venue
            </h2>
            <address className="mt-3 not-italic text-sm leading-6 text-slate-700">
              {venueInfo.addressLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
            <Link
              href="/venue"
              className="mt-3 inline-block text-sm font-medium text-brand-700 hover:underline"
            >
              View venue details &rarr;
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
