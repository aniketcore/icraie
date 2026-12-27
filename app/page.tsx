import Link from "next/link";
import { CONFERENCE_META, IMPORTANT_DATES, NEWS_ITEMS } from "./data/conference";

const SECTION_LINKS = [
  {
    href: "/call-for-papers",
    title: "Call for Papers",
    description:
      "Six technical tracks, double-blind review guidelines, page limits, and submission portal.",
  },
  {
    href: "/keynotes",
    title: "Keynote Speakers",
    description:
      "Plenary lectures by Prof. Henrik Lindqvist, Prof. Mei-Ling Zhou, Prof. Aravind Subramanian, and Dr. Claire Beaumont.",
  },
  {
    href: "/program",
    title: "Technical Program",
    description:
      "Three-day schedule across plenary sessions, technical paper tracks, workshops, and social events.",
  },
  {
    href: "/committees",
    title: "Committees",
    description:
      "Organizing chairs, track program chairs, and steering board members across 14 institutions.",
  },
  {
    href: "/registration",
    title: "Registration & Fees",
    description:
      "Early bird, standard, student, and workshop-only fee tiers in CHF with included benefits.",
  },
  {
    href: "/venue",
    title: "Venue & Travel",
    description:
      "ETH Zürich Hönggerberg Campus directions, transit, hotel blocks, and institutional sponsors.",
  },
];

export default function Home() {
  return (
    <main>
      {/* Hero Banner + Important Dates Ledger */}
      <section className="border-b border-[#d8dee6] bg-[#0f2942] text-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.35fr_0.95fr] lg:py-16">
          <div className="flex flex-col justify-center">
            <p className="text-sm font-medium text-slate-300">
              {CONFERENCE_META.edition} · {CONFERENCE_META.dates}
            </p>
            <h1 className="mt-3 font-serif-academic text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-[2.65rem]">
              {CONFERENCE_META.fullTitle}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200">
              {CONFERENCE_META.location}
            </p>
            <p className="mt-2 max-w-2xl text-sm text-slate-300">{CONFERENCE_META.proceedings}</p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/call-for-papers"
                className="border border-[#8b1e3f] bg-[#8b1e3f] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#6e1631]"
              >
                Call for Papers
              </Link>
              <Link
                href="/program"
                className="border border-slate-400 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                Technical Program
              </Link>
              <Link
                href="/registration"
                className="border border-white/30 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/20"
              >
                Registration &amp; Fees
              </Link>
            </div>
          </div>

          {/* Important Dates Ledger */}
          <aside
            id="dates"
            aria-label="Important Dates"
            className="border border-slate-700 bg-[#091b2c] p-6"
          >
            <div className="flex items-center justify-between border-b border-slate-700 pb-3">
              <h2 className="font-serif-academic text-lg font-bold text-white">Important Dates</h2>
              <span className="text-xs text-slate-300">All deadlines 23:59 AoE</span>
            </div>
            <dl className="mt-4 divide-y divide-slate-800">
              {IMPORTANT_DATES.map((item) => (
                <div
                  key={item.label}
                  className="flex items-baseline justify-between gap-4 py-2.5 text-sm"
                >
                  <dt className="text-slate-200">
                    {item.label}
                    {item.note && (
                      <span className="ml-2 text-xs text-slate-400">({item.note})</span>
                    )}
                  </dt>
                  <dd className="shrink-0 font-semibold text-white tabular-nums">{item.date}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </section>

      {/* Overview & News Sidebar */}
      <section className="border-b border-[#d8dee6] bg-white py-14 sm:py-16">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <h2 className="font-serif-academic text-2xl font-bold text-[#0f2942] sm:text-3xl">
              Conference Scope &amp; Overview
            </h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-[#1c2430]">
              <p>
                The{" "}
                <strong>
                  4th International Conference on Research in Applied Informatics &amp; Engineering
                  (ICRAIE 2027)
                </strong>{" "}
                convenes researchers, systems engineers, and academic practitioners to examine
                rigorous methods for building dependable, verifiable, and energy-proportional
                computational systems.
              </p>
              <p>
                Following prior editions in Delft (2024), Munich (2025), and Edinburgh (2026),
                ICRAIE 2027 will be hosted at the ETH Zürich Hönggerberg Campus. The program
                combines peer-reviewed technical sessions, four plenary keynote lectures, a doctoral
                consortium, and an artifact evaluation track dedicated to reproducible experimental
                science.
              </p>
              <p>
                All accepted full papers undergo double-blind peer review by at least three members
                of the Technical Program Committee and will appear in the open-access proceedings
                volume with individual DOIs.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4 border-t border-[#d8dee6] pt-6 sm:grid-cols-4">
              <div>
                <div className="font-serif-academic text-2xl font-bold text-[#0f2942] tabular-nums">
                  6
                </div>
                <div className="text-xs text-[#526071]">Technical Tracks</div>
              </div>
              <div>
                <div className="font-serif-academic text-2xl font-bold text-[#0f2942] tabular-nums">
                  4
                </div>
                <div className="text-xs text-[#526071]">Plenary Keynotes</div>
              </div>
              <div>
                <div className="font-serif-academic text-2xl font-bold text-[#0f2942] tabular-nums">
                  24%
                </div>
                <div className="text-xs text-[#526071]">2026 Acceptance Rate</div>
              </div>
              <div>
                <div className="font-serif-academic text-2xl font-bold text-[#0f2942] tabular-nums">
                  3 Days
                </div>
                <div className="text-xs text-[#526071]">Zürich, Switzerland</div>
              </div>
            </div>
          </div>

          {/* News & Announcements */}
          <aside className="border border-[#d8dee6] bg-[#f6f7f9] p-6">
            <h3 className="border-b border-[#d8dee6] pb-3 font-serif-academic text-lg font-bold text-[#0f2942]">
              Announcements &amp; Notices
            </h3>
            <ul className="mt-4 divide-y divide-[#d8dee6]">
              {NEWS_ITEMS.map((news) => (
                <li key={news.title} className="py-3.5 first:pt-0 last:pb-0">
                  <div className="text-xs font-medium text-[#8b1e3f] tabular-nums">
                    {news.date}
                  </div>
                  <h4 className="mt-1 text-sm font-semibold text-[#0f2942]">{news.title}</h4>
                  <p className="mt-1 text-sm leading-relaxed text-[#526071]">{news.summary}</p>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      {/* Conference Sections Directory */}
      <section className="bg-[#f6f7f9] py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-8 border-b border-[#d8dee6] pb-4">
            <h2 className="font-serif-academic text-2xl font-bold text-[#0f2942] sm:text-3xl">
              Conference Directory
            </h2>
            <p className="mt-2 text-sm text-[#526071] sm:text-base">
              Explore detailed information across dedicated conference pages.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SECTION_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group flex flex-col justify-between border border-[#d8dee6] bg-white p-5 transition-colors hover:border-[#0f2942]"
              >
                <div>
                  <h3 className="font-serif-academic text-lg font-bold text-[#0f2942] group-hover:text-[#8b1e3f]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#526071]">{item.description}</p>
                </div>
                <div className="mt-4 text-xs font-semibold text-[#0f2942] group-hover:text-[#8b1e3f]">
                  View page
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
