import { KeynotesSection } from "../components/KeynotesSection";
import { PageBanner } from "../components/PageBanner";

export default function KeynotesPage() {
  return (
    <main>
      <PageBanner
        currentPage="Keynotes"
        title="Plenary Keynote Speakers"
        subtitle="Distinguished scholars from KTH, NUS, IIT Madras, and INRIA Saclay will deliver plenary lectures in Auditorium G3."
      />
      <KeynotesSection />
    </main>
  );
}
