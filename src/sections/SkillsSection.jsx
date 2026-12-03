import { SKILL_CATEGORIES } from '../data/skills'
import { SectionHeader } from '../components/SectionHeader'
import { TechGlyph } from '../components/Icons'

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="py-16 sm:py-20 border-b border-[var(--border-subtle)]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="02"
          eyebrow="Skills"
          title="Technical Stack"
          subtitle="Structured around Java backend engineering and Spring, paired with Angular and modern web tooling."
        />

        {/* Bento Grid: Backend featured wider on top-left or 2-column balanced layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {SKILL_CATEGORIES.map((category) => (
            <div
              key={category.id}
              className={`rounded-2xl border p-6 transition-colors ${
                category.featured
                  ? 'border-[var(--accent)]/45 bg-[var(--bg-surface)] ring-1 ring-[var(--accent)]/15'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-surface)]'
              }`}
            >
              <div className="flex items-start justify-between gap-3 mb-5">
                <div>
                  <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                    {category.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-0.5">
                    {category.subtitle}
                  </p>
                </div>
                {category.featured && (
                  <span className="shrink-0 px-2.5 py-0.5 rounded-full bg-[var(--accent-soft)] border border-[var(--accent)]/30 text-[11px] font-mono text-[var(--accent)]">
                    Primary Focus
                  </span>
                )}
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {category.items.map((tech) => (
                  <div
                    key={tech.name}
                    className={`flex items-center gap-2.5 rounded-xl border px-3 py-2.5 ${
                      tech.priority
                        ? 'border-[var(--accent)]/35 bg-[var(--accent-soft)]'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-subtle)]'
                    }`}
                  >
                    <TechGlyph icon={tech.icon} />
                    <span className="text-xs sm:text-sm font-medium text-[var(--text-primary)] truncate">
                      {tech.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
