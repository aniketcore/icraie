import Link from "next/link";
import {
  conferenceTopics,
  keynoteSpeakers,
  organizers,
  siteConfig,
} from "@/lib/conference";

export default function HomePage() {
  return (
    <div className="space-y-10">
      {/* Welcome / About */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-2xs sm:p-8">
        <h2 className="section-bar-heading">Welcome to {siteConfig.shortName}</h2>
        <div className="mt-5 space-y-4 text-sm leading-7 text-slate-600 sm:text-base">
          <p>
            The 2027 11th International Conference and Workshops on Recent Advances and
            Innovations in Engineering ({siteConfig.shortName} &ndash;{" "}
            {siteConfig.ieeeRecord}) brings together leading academic scientists, researchers,
            practitioners, and educators to exchange research findings and discuss practical
            innovations across engineering disciplines.
          </p>
          <p>
            Organized by Universiti Teknologi MARA (UiTM) Kedah Branch, Malaysia in collaboration
            with Poornima College of Engineering, Jaipur, Rajasthan, India, with IEEE Delhi
            Section as technical and financial sponsor, the conference takes place on{" "}
            {siteConfig.dates} at {siteConfig.venueShort}, {siteConfig.city}.
          </p>
        </div>

        <div className="mt-6 flex flex-wrap gap-2.5 border-t border-slate-100 pt-5 text-xs font-bold">
          <Link
            href="/conference/authors-guideline"
            className="rounded-md border border-brand-700/20 bg-brand-50 px-3 py-1.5 text-brand-700 transition-colors hover:bg-brand-700 hover:text-white"
          >
            Author&apos;s Guideline &rarr;
          </Link>
          <Link
            href="/conference/final-manuscript-submission"
            className="rounded-md border border-brand-700/20 bg-brand-50 px-3 py-1.5 text-brand-700 transition-colors hover:bg-brand-700 hover:text-white"
          >
            Final Manuscript &rarr;
          </Link>
          <Link
            href="/program-booklet"
            className="rounded-md border border-brand-700/20 bg-brand-50 px-3 py-1.5 text-brand-700 transition-colors hover:bg-brand-700 hover:text-white"
          >
            Program Booklet &rarr;
          </Link>
          <Link
            href="/call-for-sponsors"
            className="rounded-md border border-brand-700/20 bg-brand-50 px-3 py-1.5 text-brand-700 transition-colors hover:bg-brand-700 hover:text-white"
          >
            Call for Sponsors &rarr;
          </Link>
        </div>
      </section>

      {/* Conference Tracks / Topics */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-2xs sm:p-8">
        <h2 className="section-bar-heading">Conference Topics &amp; Tracks</h2>
        <p className="mt-3 text-sm leading-6 text-slate-600">
          Submissions are welcome across the three main engineering tracks plus parallel
          workshops and tutorials.
        </p>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {conferenceTopics.map((topic, index) => (
            <div
              key={topic.title}
              className="rounded-lg border border-slate-200 bg-slate-50/60 p-5"
            >
              <p className="text-[11px] font-bold uppercase tracking-wider text-brand-700">
                Track {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-1 text-base font-bold text-navy-900">{topic.title}</h3>
              <ul className="mt-3 space-y-1.5 text-sm leading-6 text-slate-600">
                {topic.items.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-700/70" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Keynote Speakers Preview */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-2xs sm:p-8">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
          <h2 className="section-bar-heading flex-1">Keynote Speakers</h2>
          <Link
            href="/conference/keynote-speakers"
            className="shrink-0 text-sm font-bold text-brand-700 hover:underline sm:ml-4"
          >
            View all profiles &rarr;
          </Link>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {keynoteSpeakers.map((speaker) => (
            <Link
              key={speaker.name}
              href="/conference/keynote-speakers"
              className="group flex items-start gap-4 rounded-lg border border-slate-200 bg-slate-50/50 p-4 transition-all hover:border-brand-700/40 hover:bg-white hover:shadow-xs"
            >
              <div className="h-14 w-14 shrink-0 overflow-hidden rounded-full bg-brand-50 ring-2 ring-brand-700/15">
                <img
                  src={speaker.photo}
                  alt={speaker.name}
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="min-w-0">
                <h3 className="text-sm font-bold text-navy-900 group-hover:text-brand-700">
                  {speaker.name}
                </h3>
                <p className="mt-0.5 text-xs font-medium text-slate-500">
                  {speaker.title}
                </p>
                <p className="mt-1 text-xs text-slate-600">{speaker.affiliation}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* About Jaipur & Organizers */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-2xs sm:p-8">
        <h2 className="section-bar-heading">About Jaipur</h2>
        <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
          Founded in AD 1727 by Sawai Jai Singh II, Jaipur—the capital of Rajasthan—is
          popularly known as the Pink City for its broad avenues, spacious gardens, and
          distinctive pink-toned stone architecture. Laid out in the traditional nine-grid
          pattern centered on the City Palace, Jaipur is renowned for its forts, palaces, blue
          pottery, jewellery, and rich cultural heritage.
        </p>

        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          {organizers.map((org) => (
            <div
              key={org.name}
              className="rounded-lg border border-slate-200 bg-brand-50/40 p-4 text-center"
            >
              <p className="text-[10px] font-bold uppercase tracking-widest text-brand-700">
                {org.role}
              </p>
              <p className="mt-1 text-sm font-bold text-navy-900">{org.name}</p>
              <p className="mt-0.5 text-xs text-slate-600">{org.location}</p>
            </div>
          ))}
        </div>

        <div className="mt-5">
          <Link
            href="/venue"
            className="text-sm font-bold text-brand-700 hover:underline"
          >
            Explore venue &amp; transit details &rarr;
          </Link>
        </div>
      </section>
    </div>
  );
}
