import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Disclaimer",
  description: "Conference disclaimer for ICRAIE 2027.",
};

export default function DisclaimerPage() {
  return (
    <>
      <PageHeader
        eyebrow="Policy"
        title="Disclaimer"
      />

      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-2xs sm:p-8">
        <p className="text-sm leading-7 text-slate-600 sm:text-base">
          The information and views presented during this conference are those of the speakers
          and participants and do not necessarily reflect the official policies or positions of
          the conference organizers or associated organizations. The organizers do not endorse
          or assume responsibility for the accuracy, completeness, or legality of any content
          discussed or presented. Attendees are encouraged to verify any information before
          relying on it for personal or professional decisions. The conference organizers
          reserve the right to modify the agenda, speakers, or format as necessary.
          Participation in the conference is at the attendee&apos;s own risk, and the
          organizers will not be held liable for any damages or losses arising from attendance
          or engagement with the event.
        </p>
      </section>
    </>
  );
}
