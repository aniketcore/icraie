import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { siteConfig } from "@/lib/conference";

export const metadata: Metadata = {
  title: "Call for Papers",
  description: "Full paper submission tracks, review process, and presentation formats for ICRAIE 2027.",
};

const tracks = [
  {
    code: "Track I",
    title: "Computer Science Engineering / Information Technology",
    email: "icraie.cse@poornima.org",
    topics: [
      "Artificial Intelligence and Neural Networks",
      "Genetic Algorithms & Optimization Techniques",
      "Automated Software Engineering",
      "Computational Intelligence & Soft Computing",
      "Advance Computer Architecture",
      "Computer and Mathematical Modeling",
      "Mobile and Pervasive Computing",
      "Computer Aided Design and Automation",
      "Robotics & Control Systems",
      "Security and Cryptography",
      "Natural Language Processing",
      "Reconfigurable Computing",
      "Parallel, Distributed & High Performance Computing",
      "Data Mining, Warehousing & DBMS",
      "Computer Algorithms & Computer Networks",
      "Big Data, IoT & ICT for Healthcare",
    ],
  },
  {
    code: "Track II",
    title: "Electronics & Communication Engineering",
    email: "icraie.ece@poornima.org",
    topics: [
      "Wireless Communication & Networks",
      "Digital Electronics & Digital Signal Processing",
      "Microprocessor Based Technologies",
      "Radio Frequency ICs & Smart Antennas",
      "Remote Sensing, Radar & Satellite Communications",
      "EMI and EMC Technology",
      "Microwave Remote Sensing",
      "Wireless Sensor & Cognitive Radio Networks",
      "VLSI, VHDL & Chip Level Design",
      "Ubiquitous Computing & Embedded Systems",
      "Modulation, Error Control & Information Theory",
      "Optical Communications & Power Line Networks",
      "Nanoelectronics & Quantum Computing",
      "System-On-Chip (SOC) & Mechatronics",
      "Software Defined Networks & Vehicular Electronics",
    ],
  },
  {
    code: "Track III",
    title: "Electrical Engineering",
    email: "icraie.ee@poornima.org",
    topics: [
      "Renewable Energy Sources & Electrical Drives",
      "Green Computing & Load Management",
      "Power System Stability, Control & Optimization",
      "Smart Grids & Micro-Grid Issues",
      "Conventional & Renewable Power Integration",
      "Wireless Power Transmission",
      "Hybrid Electrical Vehicles & Locomotives",
      "Power Quality & Energy Efficiency / Audit",
      "Control Systems & Intelligent Machines",
      "High Voltage AC/DC & Insulation Technologies",
      "Generation, Transmission & Distribution",
      "Power Electronics Drives & Control",
      "SCADA & Electrical Measurements",
      "Electrical Machines & Lightning Protection",
    ],
  },
];

export default function CallForPapersPage() {
  return (
    <>
      <PageHeader
        eyebrow="Announcement"
        title="Call for Papers"
        description="Prospective authors from academia and industry are invited to submit original, unpublished research papers across the following tracks."
      />

      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-2xs sm:p-8">
        <div className="space-y-10">
          <div>
            <h2 className="section-bar-heading">Tracks &amp; Topics</h2>
            <div className="mt-5 space-y-5">
              {tracks.map((track) => (
                <div
                  key={track.code}
                  className="rounded-lg border border-slate-200 bg-slate-50/60 p-5"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-200 pb-3">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-brand-700">
                        {track.code}
                      </span>
                      <h3 className="text-base font-bold text-navy-900 sm:text-lg">
                        {track.title}
                      </h3>
                    </div>
                    <a
                      href={`mailto:${track.email}`}
                      className="text-xs font-semibold text-brand-700 hover:underline"
                    >
                      {track.email}
                    </a>
                  </div>
                  <ul className="mt-4 grid gap-x-6 gap-y-1.5 text-sm text-slate-600 sm:grid-cols-2">
                    {track.topics.map((topic) => (
                      <li key={topic} className="flex gap-2">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-700/70" />
                        <span>{topic}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="section-bar-heading">Paper Submission &amp; Review Process</h2>
            <div className="mt-4 space-y-3 text-sm leading-7 text-slate-600">
              <p>
                Manuscripts must be thoroughly checked for grammar and formatting, with a
                similarity score <strong>not exceeding 25%</strong>. Papers above 25%
                similarity will not be processed for review.
              </p>
              <p>
                Submit review manuscripts in PDF format (without author names or affiliations)
                via <strong>EasyChair</strong> using the official IEEE Conference Template
                (Word A4 or LaTeX). All eligible papers undergo double-blind peer review by
                the Technical Program Committee.
              </p>
              <ul className="grid gap-2 pt-1 sm:grid-cols-2">
                {[
                  "Accepted for Oral presentation",
                  "Accepted for Poster presentation",
                  "Accepted with minor corrections (Oral)",
                  "Accepted with minor corrections (Poster)",
                ].map((outcome) => (
                  <li
                    key={outcome}
                    className="rounded-md border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-navy-900"
                  >
                    {outcome}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={siteConfig.links.ieeeTemplate}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center rounded-md bg-navy-900 px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-navy-800"
              >
                Download IEEE Template
              </a>
              <Link
                href="/conference/authors-guideline"
                className="inline-flex items-center rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50"
              >
                Author Guidelines
              </Link>
              <Link
                href="/announcement/important-dates"
                className="inline-flex items-center rounded-md border border-brand-700/30 bg-brand-50 px-4 py-2 text-sm font-semibold text-brand-700 transition-colors hover:bg-brand-700 hover:text-white"
              >
                Important Dates
              </Link>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-5">
              <h3 className="text-sm font-bold text-navy-900">Oral Presentation</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                15-minute presentation covering Objective, Justification, Methodology, Results,
                and Conclusion, followed by 3–5 minutes of Q&amp;A.
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-5">
              <h3 className="text-sm font-bold text-navy-900">Poster Presentation</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                3–4 A3-size posters including Title, Authors &amp; Affiliation, Objectives,
                Methodology, Results, and Conclusion. Display space is provided.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
