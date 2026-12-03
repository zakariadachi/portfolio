import { PROFILE } from '../data/profile'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]/50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-[var(--text-muted)]">
        <div className="flex items-center gap-2 font-mono">
          <span className="text-[var(--text-primary)] font-semibold">{PROFILE.shortHandle}</span>
          <span aria-hidden="true">·</span>
          <span>&copy; {year} {PROFILE.name}</span>
        </div>

        <div className="flex items-center gap-5">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[var(--text-primary)] transition-colors"
          >
            GitHub
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[var(--text-primary)] transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            className="hover:text-[var(--text-primary)] transition-colors"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  )
}
