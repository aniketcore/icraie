import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { venueInfo } from "@/lib/conference";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with the ICRAIE 2027 organizing committee.",
};

const contacts = [
  {
    name: "Dr. Mahesh Bundele",
    role: "Conference General Co-Chair",
    emails: ["maheshbundele@poornima.org"],
    phone: "+91-9828999440",
  },
  {
    name: "Dr. Ajay Khunteta",
    role: "Track Chair (CS/IT)",
    emails: ["Khutetaajay@poornima.org", "icraie.cse@poornima.org"],
    phone: "+91-9828596101",
  },
  {
    name: "Dr. Surendra Yadav",
    role: "Track Chair (EE)",
    emails: ["surendra.yadav@poornima.org", "icraie.ee@poornima.org"],
    phone: "+91-9314178386",
  },
];

const trackEmails = [
  { label: "Track I (CS/IT)", email: "icraie.cse@poornima.org" },
  { label: "Track II (ECE)", email: "icraie.ece@poornima.org" },
  { label: "Track III (EE)", email: "icraie.ee@poornima.org" },
  { label: "Workshops", email: "icraie.wschair@poornima.org" },
  { label: "Tutorials", email: "icraie.tutorialchair@poornima.edu.in" },
];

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
            <h2 className="text-xs font-bold uppercase tracking-wider text-brand-700">
              Contacts
            </h2>
            <ul className="mt-4 divide-y divide-slate-100">
              {contacts.map((person) => (
                <li key={person.name} className="py-3 first:pt-0 last:pb-0">
                  <p className="text-sm font-bold text-navy-900">{person.name}</p>
                  {person.emails.map((email) => (
                    <p key={email} className="mt-0.5 text-sm">
                      <a
                        href={`mailto:${email}`}
                        className="font-medium text-brand-700 hover:underline"
                      >
                        {email}
                      </a>
                    </p>
                  ))}
                  <p className="mt-0.5 text-xs text-slate-500">
                    {person.role} &middot;{" "}
                    <a href={`tel:${person.phone.replace(/-/g, "")}`} className="hover:underline">
                      {person.phone}
                    </a>
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white p-6">
            <h2 className="text-xs font-bold uppercase tracking-wider text-brand-700">
              Conference Venue
            </h2>
            <address className="mt-4 not-italic text-sm leading-6 text-slate-700">
              {venueInfo.addressLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
            <Link
              href="/venue"
              className="mt-4 inline-block text-sm font-semibold text-brand-700 hover:underline"
            >
              View venue details &rarr;
            </Link>

            <div className="mt-6 border-t border-slate-100 pt-5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-brand-700">
                Track &amp; Chair Emails
              </h3>
              <ul className="mt-3 space-y-2 text-sm">
                {trackEmails.map((item) => (
                  <li key={item.email}>
                    <span className="block text-xs font-semibold text-slate-500">
                      {item.label}
                    </span>
                    <a
                      href={`mailto:${item.email}`}
                      className="font-medium text-brand-700 hover:underline"
                    >
                      {item.email}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
