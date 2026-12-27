import Link from "next/link";
import { siteConfig } from "@/lib/conference";

export function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <p className="text-base font-bold text-navy-900">{siteConfig.shortName}</p>
            <p className="mt-2 max-w-md text-sm leading-6 text-slate-600">
              {siteConfig.fullName} ({siteConfig.ieeeRecord}). Hosted on {siteConfig.dates} at{" "}
              {siteConfig.venueShort}, {siteConfig.city}.
            </p>
            <p className="mt-4 text-sm text-slate-600">
              Email:{" "}
              <a
                href={`mailto:${siteConfig.email}`}
                className="font-medium text-brand-700 hover:underline"
              >
                {siteConfig.email}
              </a>
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Conference
            </p>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li>
                <Link href="/conference/keynote-speakers" className="hover:text-navy-900">
                  Keynote Speakers
                </Link>
              </li>
              <li>
                <Link href="/conference/authors-guideline" className="hover:text-navy-900">
                  Author&apos;s Guideline
                </Link>
              </li>
              <li>
                <Link href="/registration" className="hover:text-navy-900">
                  Registration
                </Link>
              </li>
              <li>
                <Link href="/schedule" className="hover:text-navy-900">
                  Schedule
                </Link>
              </li>
              <li>
                <Link href="/program-booklet" className="hover:text-navy-900">
                  Program Booklet
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Information
            </p>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li>
                <Link href="/venue" className="hover:text-navy-900">
                  Venue
                </Link>
              </li>
              <li>
                <Link href="/committee/organizing-committee" className="hover:text-navy-900">
                  Organizing Committee
                </Link>
              </li>
              <li>
                <Link href="/call-for-sponsors" className="hover:text-navy-900">
                  Call for Sponsors
                </Link>
              </li>
              <li>
                <Link href="/more/ieee-no-show-policy" className="hover:text-navy-900">
                  IEEE No-Show Policy
                </Link>
              </li>
              <li>
                <Link href="/more/disclaimer" className="hover:text-navy-900">
                  Disclaimer
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-2 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>{siteConfig.copyright}</p>
          <p>
            <Link href="/more/past-events" className="hover:text-slate-700">
              Past Events (2014–2023)
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
