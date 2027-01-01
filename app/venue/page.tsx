import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { siteConfig, venueInfo } from "@/lib/conference";

export const metadata: Metadata = {
  title: "Venue",
  description: "Venue information, campus address, and transit distances for ICRAIE 2027.",
};

export default function VenuePage() {
  return (
    <>
      <PageHeader
        eyebrow="Location"
        title="Conference Venue"
        description={venueInfo.name}
      />

      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-2xs sm:p-8">
        <div className="grid gap-10 lg:grid-cols-3">
          <div className="space-y-4 lg:col-span-2">
            <h2 className="text-2xl font-bold text-navy-900">{venueInfo.name}</h2>
            <img
              src="/images/poornima/featured-campus.jpg"
              alt="Poornima College of Engineering, Jaipur"
              className="w-full rounded-lg border border-slate-200 object-cover"
            />
            {venueInfo.description.map((paragraph) => (
              <p key={paragraph} className="text-sm leading-7 text-slate-600 sm:text-base">
                {paragraph}
              </p>
            ))}

            <div className="pt-4">
              <h3 className="text-lg font-bold text-navy-900">What&apos;s Nearby</h3>
              <div className="mt-4 overflow-hidden rounded-lg border border-slate-200 bg-white">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
                    <tr>
                      <th className="px-4 py-3 font-semibold">Landmark</th>
                      <th className="px-4 py-3 text-right font-semibold">Distance</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {venueInfo.nearby.map((item) => (
                      <tr key={item.place}>
                        <td className="px-4 py-3 text-slate-800">{item.place}</td>
                        <td className="px-4 py-3 text-right font-medium text-slate-600">
                          {item.distance}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <aside className="space-y-6">
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-6">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-brand-700">
                Getting Here
              </h3>
              <address className="mt-3 not-italic text-sm leading-6 text-slate-700">
                {venueInfo.addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
              <a
                href={siteConfig.links.venueMap}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex w-full items-center justify-center rounded-md bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-800"
              >
                Open in Google Maps
              </a>
            </div>

            <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
              <img
                src="/images/poornima/road-map.jpg"
                alt="Road map to Poornima Foundation, Jaipur"
                className="w-full object-contain"
              />
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
