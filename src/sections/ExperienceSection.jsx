import { TIMELINE_ITEMS } from '../data/experience'
import { SectionHeader } from '../components/SectionHeader'
import { BriefcaseIcon, GraduationCapIcon } from '../components/Icons'

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="py-16 sm:py-20 border-b border-[var(--border-subtle)]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="04"
          eyebrow="Experience & Education"
          title="Background & Training"
          subtitle="Academic specialization in Java & Angular combined with hands-on industrial internship experience."
        />

        <div className="relative pl-6 sm:pl-8 border-l border-[var(--border-strong)] space-y-8">
          {TIMELINE_ITEMS.map((item) => {
            const isWork = item.type === 'experience'
            return (
              <div key={item.id} className="relative">
                {/* Timeline node */}
                <span
                  className={`absolute -left-[33px] sm:-left-[41px] top-1 inline-flex items-center justify-center w-6 h-6 rounded-full border ${
                    isWork
                      ? 'bg-[var(--accent-primary)] border-[var(--accent-primary)] text-white'
                      : 'bg-[var(--bg-surface)] border-[var(--accent)] text-[var(--accent)]'
                  }`}
                  aria-hidden="true"
                >
                  {isWork ? (
                    <BriefcaseIcon className="w-3.5 h-3.5" />
                  ) : (
                    <GraduationCapIcon className="w-3.5 h-3.5" />
                  )}
                </span>

                <article className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className="font-mono text-xs text-[var(--accent)] font-medium">
                      {item.period}
                    </span>
                    <span className="text-xs font-mono text-[var(--text-muted)]">
                      {item.location}
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                    {item.title}
                  </h3>
                  <p className="text-sm font-medium text-[var(--text-secondary)] mt-0.5 mb-3">
                    {item.organization}
                  </p>

                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-4">
                    {item.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-0.5 rounded-md text-xs font-mono bg-[var(--bg-subtle)] text-[var(--text-secondary)] border border-[var(--border-subtle)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
