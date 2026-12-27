import Link from "next/link";
import {
  conferenceTopics,
  importantDates,
  keynoteSpeakers,
  organizers,
  siteConfig,
} from "@/lib/conference";

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="border-b border-slate-200 bg-navy-900 text-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium tracking-wide text-slate-100">
                {siteConfig.ieeeRecord}
              </span>
              <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium tracking-wide text-slate-100">
                {siteConfig.edition}
              </span>
            </div>

            <h1 className="mt-6 text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
              {siteConfig.fullName}
            </h1>

            <p className="mt-4 text-lg font-medium text-sky-200">
              {siteConfig.shortName} &middot; &ldquo;{siteConfig.theme}&rdquo;
            </p>

            <div className="mt-8 flex flex-col gap-3 text-sm text-slate-200 sm:flex-row sm:items-center sm:gap-6">
              <span className="inline-flex items-center gap-2">
                <svg className="h-4 w-4 text-sky-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                {siteConfig.dates}
              </span>
              <span className="inline-flex items-center gap-2">
                <svg className="h-4 w-4 text-sky-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                {siteConfig.venueShort}, {siteConfig.city}
              </span>
            </div>

            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href={siteConfig.links.paperSubmission}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-md bg-white px-5 py-2.5 text-sm font-semibold text-navy-900 transition-colors hover:bg-slate-100"
              >
                Submit Paper
              </a>
              <Link
                href="/registration"
                className="inline-flex items-center justify-center rounded-md border border-white/30 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/20"
              >
                Registration
              </Link>
              <Link
                href="/schedule"
                className="inline-flex items-center justify-center rounded-md border border-white/20 px-5 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:bg-white/10 hover:text-white"
              >
                View Schedule
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Important Dates */}
      <section className="border-b border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-brand-700">
            Important Dates
          </h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {importantDates.map((item) => (
              <div
                key={item.label}
                className={`rounded-lg border p-4 ${
                  item.highlight
                    ? "border-brand-700/30 bg-brand-50"
                    : "border-slate-200 bg-white"
                }`}
              >
                <p
                  className={`text-sm font-bold ${
                    item.highlight ? "text-brand-700" : "text-navy-900"
                  }`}
                >
                  {item.date}
                </p>
                <p className="mt-1.5 text-xs leading-5 text-slate-600">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Welcome */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold tracking-tight text-navy-900">
              Welcome to {siteConfig.shortName}
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600">
              The 2020 4th International Conference and Workshops on Recent Advances and Innovations in
              Engineering ({siteConfig.shortName} &ndash; {siteConfig.ieeeRecord}) brings
              together leading academic scientists, researchers, practitioners, and educators to
              exchange research findings and discuss practical innovations across engineering
              disciplines.
            </p>
            <p className="mt-4 text-base leading-7 text-slate-600">
              Organized by Universiti Teknologi MARA (UiTM) Kedah Branch, Malaysia in collaboration with Poornima
              College of Engineering, Jaipur, Rajasthan, India, and technically sponsored by the
              IEEE Delhi Section as technical and financial sponsor, the conference takes
              place on {siteConfig.dates} at {siteConfig.venueShort}, {siteConfig.city}, under
              the theme <em>&ldquo;{siteConfig.theme}&rdquo;</em>.
            </p>
          </div>

          <aside className="rounded-lg border border-slate-200 bg-slate-50 p-6">
            <h3 className="text-sm font-semibold text-navy-900">Quick Links</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/conference/authors-guideline"
                  className="text-brand-700 hover:underline"
                >
                  Author&apos;s Guideline &rarr;
                </Link>
              </li>
              <li>
                <Link
                  href="/conference/final-manuscript-submission"
                  className="text-brand-700 hover:underline"
                >
                  Final Manuscript Submission &rarr;
                </Link>
              </li>
              <li>
                <Link
                  href="/conference/keynote-speakers"
                  className="text-brand-700 hover:underline"
                >
                  Keynote Speakers &rarr;
                </Link>
              </li>
              <li>
                <Link href="/program-booklet" className="text-brand-700 hover:underline">
                  Program Booklet (PDF) &rarr;
                </Link>
              </li>
              <li>
                <Link href="/venue" className="text-brand-700 hover:underline">
                  Venue &amp; Directions &rarr;
                </Link>
              </li>
              <li>
                <Link href="/call-for-sponsors" className="text-brand-700 hover:underline">
                  Call for Sponsors &rarr;
                </Link>
              </li>
            </ul>
          </aside>
        </div>
      </section>

      {/* Conference Topics */}
      <section className="border-y border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold tracking-tight text-navy-900">
              Conference Topics
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Submissions are welcome across the three main engineering tracks plus parallel workshops and tutorials.
            </p>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {conferenceTopics.map((topic, index) => (
              <div
                key={topic.title}
                className="rounded-lg border border-slate-200 bg-white p-6"
              >
                <p className="text-xs font-semibold text-brand-700">
                  Track {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-1 text-base font-semibold text-navy-900">
                  {topic.title}
                </h3>
                <ul className="mt-3 space-y-1.5 text-sm leading-6 text-slate-600">
                  {topic.items.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-slate-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Keynote Speakers Preview */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-navy-900">
              Keynote Speakers
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Distinguished researchers and academic leaders speaking at {siteConfig.shortName}.
            </p>
          </div>
          <Link
            href="/conference/keynote-speakers"
            className="text-sm font-medium text-brand-700 hover:underline"
          >
            View full profiles &rarr;
          </Link>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {keynoteSpeakers.map((speaker) => (
            <Link
              key={speaker.name}
              href="/conference/keynote-speakers"
              className="group rounded-lg border border-slate-200 bg-white p-5 transition-colors hover:border-brand-700/40 hover:bg-slate-50"
            >
              <div className="h-11 w-11 overflow-hidden rounded-full bg-brand-50">
                <img
                  src={speaker.photo}
                  alt={speaker.name}
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <h3 className="mt-4 text-sm font-semibold text-navy-900 group-hover:text-brand-700">
                {speaker.name}
              </h3>
              <p className="mt-1 text-xs text-slate-500">{speaker.title}</p>
              <p className="mt-1 text-xs leading-5 text-slate-600">{speaker.affiliation}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* About Jaipur */}
      <section className="border-t border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="max-w-3xl">
            <h2 className="text-2xl font-bold tracking-tight text-navy-900">
              About Jaipur
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600">
              Founded in AD 1727 by Sawai Jai Singh II, Jaipur—the capital of Rajasthan—is
              popularly known as the Pink City for its broad avenues, spacious gardens, and
              distinctive pink-toned stone architecture. Laid out in the traditional nine-grid
              pattern centered on the City Palace, Jaipur is renowned for its forts, palaces,
              blue pottery, jewellery, and rich cultural heritage.
            </p>
            <div className="mt-5">
              <Link href="/venue" className="text-sm font-medium text-brand-700 hover:underline">
                Explore venue &amp; nearby attractions &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Organizers */}
      <section className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <div className="grid gap-6 md:grid-cols-3">
            {organizers.map((org) => (
              <div
                key={org.name}
                className="rounded-lg border border-slate-200 bg-slate-50 p-5 text-center"
              >
                <p className="text-[11px] font-semibold uppercase tracking-widest text-slate-500">
                  {org.role}
                </p>
                <p className="mt-2 text-base font-semibold text-navy-900">{org.name}</p>
                <p className="mt-1 text-xs text-slate-600">{org.location}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-8 border-t border-slate-100 pt-8">
            <img
              src="/images/poornima/sponsor-ieee-pce.png"
              alt="IEEE Delhi Section and Poornima College of Engineering"
              className="h-14 w-auto object-contain"
            />
            <img
              src="/images/poornima/sponsor-societies.png"
              alt="IEI, ISTE, and ISLE"
              className="h-14 w-auto object-contain"
            />
          </div>
        </div>
      </section>
    </>
  );
}
