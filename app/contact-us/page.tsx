import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { siteConfig, venueInfo } from "@/lib/conference";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with the ICRAIE 2025 organizing committee.",
};

export default function ContactUsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Get in Touch"
        title="Contact Us"
        description="Have questions about submissions, registration, sponsorship, or attendance? Reach out to our secretariat."
      />

      <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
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
              For general inquiries, author support, registration, and sponsorship requests.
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
