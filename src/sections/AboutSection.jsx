import { PROFILE } from '../data/profile'
import { SectionHeader } from '../components/SectionHeader'

export function AboutSection() {
  return (
    <section
      id="about"
      className="py-16 sm:py-20 border-b border-[var(--border-subtle)]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="01"
          eyebrow="About"
          title="Backend-driven mindset with full-stack versatility"
          subtitle={PROFILE.about.summary}
        />

        {/* Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Narrative Card */}
          <div className="lg:col-span-7 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-7 space-y-4">
            {PROFILE.about.paragraphs.map((text, idx) => (
              <p
                key={idx}
                className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed"
              >
                {text}
              </p>
            ))}
          </div>

          {/* Compact Highlights Bento Stack */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-4">
            {PROFILE.about.highlights.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 flex flex-col justify-center"
              >
                <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent)]">
                  {item.label}
                </span>
                <p className="mt-1 font-display text-base sm:text-lg font-bold text-[var(--text-primary)]">
                  {item.value}
                </p>
                <p className="mt-0.5 text-xs sm:text-sm text-[var(--text-secondary)]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
