import { ConferencePageClient } from "./components/ConferencePageClient";

export const revalidate = 300;

export default function Home() {
  return <ConferencePageClient />;
}
