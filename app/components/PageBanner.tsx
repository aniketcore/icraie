import Link from "next/link";

export function PageBanner({
  title,
  subtitle,
  currentPage,
}: {
  title: string;
  subtitle: string;
  currentPage: string;
}) {
  return (
    <section className="border-b border-[#d8dee6] bg-[#0f2942] py-10 text-white sm:py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <nav aria-label="Breadcrumb" className="text-xs text-slate-300">
          <Link href="/" className="hover:text-white hover:underline">
            ICRAIE 2027
          </Link>
          <span className="mx-2 text-slate-500">/</span>
          <span className="text-white">{currentPage}</span>
        </nav>
        <h1 className="mt-3 font-serif-academic text-3xl font-bold text-white sm:text-4xl">
          {title}
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-200 sm:text-base">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
