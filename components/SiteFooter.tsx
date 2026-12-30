import Link from "next/link";
import { siteConfig } from "@/lib/conference";

const quickLinksCol1 = [
  { label: "Home", href: "/" },
  { label: "Keynote Speakers", href: "/conference/keynote-speakers" },
  { label: "Author's Guideline", href: "/conference/authors-guideline" },
  { label: "Final Manuscript", href: "/conference/final-manuscript-submission" },
  { label: "Schedule", href: "/schedule" },
  { label: "Program Booklet", href: "/program-booklet" },
];

const quickLinksCol2 = [
  { label: "Registration", href: "/registration" },
  { label: "Call for Sponsors", href: "/call-for-sponsors" },
  { label: "Organizing Committee", href: "/committee/organizing-committee" },
  { label: "Venue", href: "/venue" },
  { label: "IEEE No-Show Policy", href: "/more/ieee-no-show-policy" },
  { label: "Contact Us", href: "/contact-us" },
];

export function SiteFooter() {
  return (
    <footer className="border-t-4 border-brand-700 bg-gradient-to-b from-[#112d4a] to-[#081726] text-slate-200">
      <div className="mx-auto grid max-w-[1320px] gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.25fr_1fr_1.45fr] lg:py-14">
        {/* Column 1: Brand / About */}
        <div>
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-white p-1.5 shadow-xs">
              <img
                src="/images/poornima/pce-logo.png"
                alt="Poornima College of Engineering logo"
                className="h-full w-full object-contain"
              />
            </span>
            <div>
              <h3 className="text-xl font-extrabold tracking-tight text-white">
                {siteConfig.shortName}
              </h3>
              <span className="mt-0.5 inline-block rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-semibold text-sky-200">
                {siteConfig.edition} &bull; {siteConfig.dates}
              </span>
            </div>
          </div>
          <p className="mt-4 max-w-md text-sm leading-6 text-slate-300">
            {siteConfig.fullName} ({siteConfig.ieeeRecord}), hosted by{" "}
            {siteConfig.venueShort}, {siteConfig.city}.
          </p>
        </div>

        {/* Column 2: Contact Us */}
        <div>
          <h4 className="text-xs font-extrabold uppercase tracking-widest text-sky-300">
            Contact Us
          </h4>
          <div className="mt-4 space-y-3 text-sm text-slate-300">
            <p>
              <a
                href={`mailto:${siteConfig.email}`}
                className="font-semibold text-sky-200 transition-colors hover:text-white hover:underline"
              >
                {siteConfig.email}
              </a>
            </p>
            <div className="flex flex-col space-y-1 text-slate-300">
              <a href="tel:+919828999440" className="hover:text-white">
                +91-9828999440
              </a>
              <a href="tel:+919828596101" className="hover:text-white">
                +91-9828596101
              </a>
              <a href="tel:+919314178386" className="hover:text-white">
                +91-9314178386
              </a>
            </div>
            <p>
              <a
                href={siteConfig.links.venueMap}
                target="_blank"
                rel="noreferrer"
                className="leading-6 hover:text-white"
              >
                {siteConfig.venueShort},
                <br />
                Sitapura, Jaipur, Rajasthan – 302022
              </a>
            </p>
          </div>
        </div>

        {/* Column 3: Two-column Quick Links */}
        <div>
          <h4 className="text-xs font-extrabold uppercase tracking-widest text-sky-300">
            Quick Links
          </h4>
          <div className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm text-slate-300">
            <ul className="space-y-2">
              {quickLinksCol1.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition-all hover:pl-1 hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <ul className="space-y-2">
              {quickLinksCol2.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition-all hover:pl-1 hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom copyright bar */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1320px] flex-col items-center justify-between gap-2 px-4 py-4 text-xs text-slate-400 sm:flex-row sm:px-6">
          <p>{siteConfig.copyright}</p>
          <div className="flex items-center gap-4">
            <Link href="/more/past-events" className="hover:text-white">
              Past Events
            </Link>
            <span className="text-white/20">|</span>
            <Link href="/more/disclaimer" className="hover:text-white">
              Disclaimer
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
