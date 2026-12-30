interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
}

export function PageHeader({ eyebrow, title, description }: PageHeaderProps) {
  return (
    <div className="mb-8 text-center">
      {eyebrow && (
        <span className="inline-block rounded-full border border-brand-700/20 bg-brand-50 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-brand-700">
          {eyebrow}
        </span>
      )}
      <div className="mt-3 flex items-center justify-center gap-4">
        <span
          aria-hidden="true"
          className="h-[2px] flex-1 max-w-20 bg-gradient-to-r from-transparent to-brand-700"
        />
        <h1 className="text-2xl font-extrabold tracking-tight text-navy-900 sm:text-3xl">
          {title}
        </h1>
        <span
          aria-hidden="true"
          className="h-[2px] flex-1 max-w-20 bg-gradient-to-l from-transparent to-brand-700"
        />
      </div>
      {description && (
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">
          {description}
        </p>
      )}
    </div>
  );
}
