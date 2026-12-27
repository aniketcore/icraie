import { CommitteesSection } from "../components/CommitteesSection";
import { PageBanner } from "../components/PageBanner";

export default function CommitteesPage() {
  return (
    <main>
      <PageBanner
        currentPage="Committees"
        title="Organizing & Program Committees"
        subtitle="ICRAIE 2027 is guided by an international steering board, organizing chairs, and track program chairs representing 14 institutions."
      />
      <CommitteesSection />
    </main>
  );
}
