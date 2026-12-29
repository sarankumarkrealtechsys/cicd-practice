interface SectionHeaderProps {
  index: string;
  kicker: string;
  title: string;
  description?: string;
}

export function SectionHeader({
  index,
  kicker,
  title,
  description,
}: SectionHeaderProps) {
  return (
    <div className="mb-12 flex flex-col gap-4 border-b border-line pb-8 md:mb-16 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        <p className="mb-3 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-muted">
          <span className="text-accent-text">{index}</span>
          <span aria-hidden="true" className="h-px w-6 bg-line-strong" />
          <span>{kicker}</span>
        </p>
        <h2 className="font-display text-3xl font-normal tracking-[-0.02em] text-ink sm:text-4xl lg:text-[2.75rem] lg:leading-[1.08]">
          {title}
        </h2>
      </div>
      {description ? (
        <p className="max-w-sm text-sm leading-relaxed text-muted md:text-right">
          {description}
        </p>
      ) : null}
    </div>
  );
}
