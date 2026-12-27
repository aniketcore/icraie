import { PageBanner } from "../components/PageBanner";

export default function VenuePage() {
  return (
    <main>
      <PageBanner
        currentPage="Venue & Travel"
        title="Venue, Travel & Institutional Partners"
        subtitle="ICRAIE 2027 is hosted at the ETH Zürich Hönggerberg Campus in Zürich, Switzerland."
      />

      <section className="bg-white py-12 sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <h2 className="font-serif-academic text-2xl font-bold text-[#0f2942]">
                Campus &amp; Local Transit
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#1c2430]">
                All technical sessions and plenary lectures take place at the{" "}
                <strong>ETH Zürich Hönggerberg Campus</strong> (Vladimir-Prelog-Weg 1–5, 8093
                Zürich), approximately 20 minutes by direct bus (Line 80 / 69) or ETH Link shuttle
                from Zürich Hauptbahnhof.
              </p>
              <div className="mt-5 space-y-3 border border-[#d8dee6] bg-[#f6f7f9] p-5 text-sm">
                <div>
                  <span className="font-semibold text-[#0f2942]">Primary Auditorium:</span>{" "}
                  <span className="text-[#526071]">HCI Building, Auditorium G3</span>
                </div>
                <div>
                  <span className="font-semibold text-[#0f2942]">Airport Connection:</span>{" "}
                  <span className="text-[#526071]">
                    Zürich Airport (ZRH) is 25 minutes by SBB rail to Zürich Oerlikon, followed by
                    Bus 80 directly to ETH Hönggerberg.
                  </span>
                </div>
                <div>
                  <span className="font-semibold text-[#0f2942]">Accommodation Blocks:</span>{" "}
                  <span className="text-[#526071]">
                    Discounted academic rates reserved at Hotel Coronado and Sorell Hotel Rex until
                    September 10, 2027.
                  </span>
                </div>
                <div>
                  <span className="font-semibold text-[#0f2942]">Visa Invitation Letters:</span>{" "}
                  <span className="text-[#526071]">
                    Issued automatically upon completed registration via the secretariat desk.
                  </span>
                </div>
              </div>
            </div>

            <div>
              <h2 className="font-serif-academic text-2xl font-bold text-[#0f2942]">
                Institutional Partners &amp; Sponsors
              </h2>
              <p className="mt-3 text-sm text-[#526071]">
                ICRAIE 2027 gratefully acknowledges support from academic societies and research
                foundations.
              </p>
              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {[
                  "ETH Zürich Dept. of Computer Science",
                  "Swiss Society for Informatics",
                  "European Systems Research Council",
                  "Helvetia Computing Lab",
                  "Nordic Dependable Systems Consortium",
                  "OpenBench Initiative",
                ].map((partner) => (
                  <div
                    key={partner}
                    className="flex min-h-[84px] items-center justify-center border border-[#d8dee6] bg-[#f6f7f9] p-3 text-center text-xs font-semibold text-[#0f2942]"
                  >
                    {partner}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
