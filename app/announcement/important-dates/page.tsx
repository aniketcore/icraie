import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Important Dates",
  description: "All submission, notification, registration, workshop, and tutorial deadlines for ICRAIE 2027.",
};

const groups = [
  {
    title: "Main Conference",
    rows: [
      { event: "Last Date of Paper Submission", date: "30 June 2027" },
      { event: "Acceptance Notification", date: "31 August 2027" },
      { event: "Camera-Ready Paper Submission", date: "30 October 2027" },
      { event: "Last Date of Registration", date: "15 November 2027" },
      { event: "Conference Dates", date: "1 – 3 December 2027", highlight: true },
    ],
  },
  {
    title: "Workshops",
    rows: [
      { event: "Proposal Submission Deadline", date: "31 May 2027" },
      { event: "Decisions Communicated", date: "15 June 2027" },
      { event: "CFP and Website for Each Workshop", date: "30 June 2027" },
      { event: "Suggested Workshop Paper Submission", date: "31 August 2027" },
      { event: "Suggested Workshop Paper Notification", date: "15 October 2027" },
      { event: "Workshop Papers Camera-Ready", date: "31 October 2027" },
    ],
  },
  {
    title: "Tutorials",
    rows: [
      { event: "Tutorial Submission Date", date: "30 June 2027" },
      { event: "Acceptance Notification", date: "31 July 2027" },
      { event: "Presentation Slides Due", date: "1 October 2027" },
    ],
  },
];

export default function ImportantDatesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Announcement"
        title="Important Dates"
        description="Key deadlines for the ICRAIE 2027 main conference, workshops, and tutorials."
      />

      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-2xs sm:p-8">
        <div className="space-y-8">
          {groups.map((group) => (
            <div key={group.title}>
              <h2 className="section-bar-heading">{group.title}</h2>
              <div className="mt-4 overflow-hidden rounded-lg border border-slate-200">
                <table className="w-full text-left text-sm">
                  <thead className="bg-navy-900 text-white">
                    <tr>
                      <th className="px-4 py-3 font-bold">Event</th>
                      <th className="px-4 py-3 text-right font-bold">Date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {group.rows.map((row) => (
                      <tr
                        key={row.event}
                        className={row.highlight ? "bg-brand-50/80" : "hover:bg-slate-50"}
                      >
                        <td className="px-4 py-3 text-slate-700">{row.event}</td>
                        <td
                          className={`whitespace-nowrap px-4 py-3 text-right font-bold ${
                            row.highlight ? "text-brand-700" : "text-navy-900"
                          }`}
                        >
                          {row.date}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
