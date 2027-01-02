import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Call for Workshops",
  description: "One-day workshop proposal guidelines, themes, and deadlines for ICRAIE 2027.",
};

const themes = [
  "Big Data",
  "Software Defined Networking / NFV",
  "Smart City",
  "Pervasive Computing",
  "Wearable Sensors Devices & Technologies",
  "Smart Grid",
  "Micro Grids",
  "Renewable Energy",
  "Thin Film Technology",
  "Hardware Security",
  "Image & Video Processing",
  "Wireless Sensor Networks",
];

const requirements = [
  "Workshop title",
  "Draft Call for Papers outlining scope and topics",
  "Brief summary and justification with benefits to the ICRAIE 2027 community",
  "Proposed format and agenda",
  "Expected number of submissions, acceptance rate, and attendees",
  "Program chair(s) and tentative program committee",
  "One-paragraph biographical sketch for each organizer",
  "Previous edition details (if held before): submissions, accepted papers, attendees",
];

const criteria = [
  "Relevance within ICRAIE scope and interest to the technical community.",
  "Novelty compared to other proposed workshops.",
  "Likely impact and expected participation.",
  "Strength of researchers committed to serve on the program committee.",
];

const workshopDates = [
  { event: "Proposal Submission Deadline", date: "31 May 2027" },
  { event: "Decisions Communicated", date: "15 June 2027" },
  { event: "CFP and Website for Each Workshop", date: "30 June 2027" },
  { event: "Suggested Workshop Paper Submission", date: "31 August 2027" },
  { event: "Suggested Workshop Paper Notification", date: "15 October 2027" },
  { event: "Workshop Papers Camera-Ready", date: "31 October 2027" },
  { event: "Workshops Held in Parallel", date: "3 December 2027" },
];

export default function CallForWorkshopsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Announcement"
        title="Call for Workshops"
        description="Proposals are invited for one-day (6–7 hour) workshops held in conjunction with ICRAIE 2027 on 3 December 2027."
      />

      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-2xs sm:p-8">
        <div className="space-y-10">
          <div>
            <h2 className="section-bar-heading">Workshop Themes</h2>
            <div className="mt-4 grid gap-2.5 sm:grid-cols-2 md:grid-cols-3">
              {themes.map((theme) => (
                <div
                  key={theme}
                  className="rounded-lg border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm font-medium text-navy-900"
                >
                  {theme}
                </div>
              ))}
            </div>
            <p className="mt-4 text-sm leading-6 text-slate-600">
              Submit workshop proposals by email to{" "}
              <a
                href="mailto:icraie.wschair@poornima.org"
                className="font-semibold text-brand-700 hover:underline"
              >
                icraie.wschair@poornima.org
              </a>{" "}
              by <strong>31 May 2027</strong>. Proceedings will be made available to workshop
              attendees and published online.
            </p>
          </div>

          <div>
            <h2 className="section-bar-heading">Proposal Requirements</h2>
            <ul className="mt-4 space-y-2 text-sm leading-6 text-slate-600">
              {requirements.map((item) => (
                <li key={item} className="flex gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-700/70" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="section-bar-heading">Proposal Evaluation Criteria</h2>
            <ul className="mt-4 space-y-2 text-sm leading-6 text-slate-600">
              {criteria.map((item) => (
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
                Workshop Chair
              </p>
              <p className="mt-1 text-base font-bold text-navy-900">Marcin Paprzycki</p>
              <p className="text-sm text-slate-600">Warsaw Management University, Poland</p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-brand-50/50 p-5">
              <p className="text-[11px] font-bold uppercase tracking-wider text-brand-700">
                Workshop Co-Chair
              </p>
              <p className="mt-1 text-base font-bold text-navy-900">Surendra Yadav</p>
              <p className="text-sm text-slate-600">Poornima College of Engineering, Jaipur</p>
            </div>
          </div>

          <div>
            <h2 className="section-bar-heading">Workshops Important Dates</h2>
            <div className="mt-4 overflow-hidden rounded-lg border border-slate-200">
              <table className="w-full text-left text-sm">
                <thead className="bg-navy-900 text-white">
                  <tr>
                    <th className="px-4 py-3 font-bold">Milestone</th>
                    <th className="px-4 py-3 text-right font-bold">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {workshopDates.map((row) => (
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
