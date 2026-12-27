import { PageBanner } from "../components/PageBanner";
import { ProgramSchedule } from "../components/ProgramSchedule";

export default function ProgramPage() {
  return (
    <main>
      <PageBanner
        currentPage="Program"
        title="Technical Program & Schedule"
        subtitle="Three days of plenary lectures, peer-reviewed paper sessions, workshops, and the doctoral consortium at ETH Zürich Hönggerberg."
      />
      <ProgramSchedule />
    </main>
  );
}
