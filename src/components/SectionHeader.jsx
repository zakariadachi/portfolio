export function SectionHeader({ index, eyebrow, title, subtitle }) {
  return (
    <div className="mb-10 max-w-2xl">
      <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[var(--accent)] mb-2.5">
        <span>{index}</span>
        <span aria-hidden="true" className="opacity-50">//</span>
        <span>{eyebrow}</span>
      </div>
      <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-2.5 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  )
}
