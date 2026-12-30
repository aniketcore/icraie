import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { siteConfig, sponsorTiers } from "@/lib/conference";

export const metadata: Metadata = {
  title: "Call for Sponsors",
  description: "Sponsorship packages and opportunities for ICRAIE 2027.",
};

export default function CallForSponsorsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Partnerships"
        title="Call for Sponsors"
        description="Connect your organization with researchers, educators, and industry leaders at ICRAIE 2027. Platinum Patron (INR 300,000 / USD 4,500) is also available."
      />

      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-2xs sm:p-8">
        <div className="max-w-3xl space-y-4 text-sm leading-7 text-slate-600 sm:text-base">
          <p>
            Sponsoring {siteConfig.shortName} offers a valuable opportunity to engage with
            professionals and experts from academia, government agencies, research institutions,
            and industry worldwide. Organized with 25% financial and technical sponsorship by IEEE Delhi Section, the conference spans Electrical, Electronics, and Computer Engineering across
            engineering and technology disciplines.
          </p>
          <p>
            Partner with us to showcase your products, build lasting collaborations, and amplify
            your brand&apos;s visibility across the conference e-booklet, website, banners, and
            event spaces.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {sponsorTiers.map((tier) => (
            <div
              key={tier.name}
              className={`flex flex-col rounded-lg border p-6 ${
                tier.highlight
                  ? "border-brand-700 bg-brand-50/50"
                  : "border-slate-200 bg-white"
              }`}
            >
              <h2 className="text-lg font-bold text-navy-900">{tier.name}</h2>
              <p className="mt-2 text-3xl font-bold tracking-tight text-brand-700">
                {tier.amount}
              </p>
              <ul className="mt-6 flex-1 space-y-3 text-sm leading-6 text-slate-600">
                {tier.benefits.map((benefit) => (
                  <li key={benefit} className="flex gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-700" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-lg border border-slate-200 bg-slate-50 p-6 sm:flex sm:items-center sm:justify-between">
          <div>
            <h3 className="text-base font-semibold text-navy-900">
              Interested in sponsoring {siteConfig.shortName}?
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              Reach out to the organizing team at{" "}
              <a
                href={`mailto:${siteConfig.email}`}
                className="font-medium text-brand-700 hover:underline"
              >
                {siteConfig.email}
              </a>
              .
            </p>
          </div>
          <Link
            href="/contact-us"
            className="mt-4 inline-flex items-center rounded-md bg-navy-900 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-navy-800 sm:mt-0"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </>
  );
}
