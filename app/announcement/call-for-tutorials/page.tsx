import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Call for Tutorials",
  description: "Full-day and half-day tutorial proposal guidelines and deadlines for ICRAIE 2027.",
};

const materials = [
  "500-word abstract along with the tutorial title",
  "Up to 2-page description (excluding references and appendix)",
  "500-word biography for each speaker (longer bio optional)",
  "Intended audience and prerequisite knowledge clearly identified",
];

const tutorialDates = [
  { event: "Tutorial Submission Date", date: "30 June 2027" },
  { event: "Acceptance Notification", date: "31 July 2027" },
  { event: "Presentation Slides Due", date: "1 October 2027" },
];

export default function CallForTutorialsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Announcement"
        title="Call for Tutorials"
        description="Proposals are invited for full-day (6-hour) and half-day (3-hour) tutorials on emerging topics within the scope of ICRAIE 2027."
      />

      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-2xs sm:p-8">
        <div className="space-y-10">
          <div className="space-y-3 text-sm leading-7 text-slate-600 sm:text-base">
            <p>
              Tutorial proposals must clearly identify the intended audience and any
              prerequisite knowledge required. Proposals must be no more than three pages and
              include enough detail to convey the scope, depth of coverage, and brief
              biography of the speaker(s). Honorarium / financial support may be provided for
              selected tutorials.
            </p>
            <p>
              Submit tutorial proposals by email to{" "}
              <a
                href="mailto:icraie.tutorialchair@poornima.edu.in"
                className="font-semibold text-brand-700 hover:underline"
              >
                icraie.tutorialchair@poornima.edu.in
              </a>
              .
            </p>
          </div>

          <div>
            <h2 className="section-bar-heading">Required Materials</h2>
            <ul className="mt-4 space-y-2 text-sm leading-6 text-slate-600">
              {materials.map((item) => (
                <li key={item} className="flex gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-700/70" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-lg border border-slate-200 bg-brand-50/50 p-5">
              <p className="text-[11px] font-bold uppercase tracking-wider text-brand-700">
                Tutorial Chair
              </p>
              <p className="mt-1 text-base font-bold text-navy-900">Maria Ganzha</p>
              <p className="text-sm text-slate-600">
                Systems Research Institute, Polish Academy of Sciences, Poland
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-brand-50/50 p-5">
              <p className="text-[11px] font-bold uppercase tracking-wider text-brand-700">
                Tutorial Co-Chair
              </p>
              <p className="mt-1 text-base font-bold text-navy-900">Yogesh Singh</p>
              <p className="text-sm text-slate-600">NIT Patna, India</p>
            </div>
          </div>

          <div>
            <h2 className="section-bar-heading">Tutorials Important Dates</h2>
            <div className="mt-4 overflow-hidden rounded-lg border border-slate-200">
              <table className="w-full text-left text-sm">
                <thead className="bg-navy-900 text-white">
                  <tr>
                    <th className="px-4 py-3 font-bold">Milestone</th>
                    <th className="px-4 py-3 text-right font-bold">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {tutorialDates.map((row) => (
                    <tr key={row.event} className="hover:bg-slate-50">
                      <td className="px-4 py-3 text-slate-700">{row.event}</td>
                      <td className="whitespace-nowrap px-4 py-3 text-right font-bold text-navy-900">
                        {row.date}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
