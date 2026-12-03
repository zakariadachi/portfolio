import { ArrowUpRightIcon, GitHubIcon } from './Icons'

export function ProjectCard({ project }) {
  const statusStyles = {
    primary: 'bg-blue-500/10 text-blue-500 dark:text-sky-400 border-blue-500/25',
    wip: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/25',
    secondary: 'bg-slate-500/10 text-[var(--text-secondary)] border-[var(--border-strong)]',
  }

  return (
    <article className="group flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 transition-colors duration-200 hover:border-[var(--accent)]/50">
      <div>
        {/* Header & Status */}
        <div className="flex items-start justify-between gap-3 mb-4">
          <div>
            <h3 className="font-display text-xl font-bold text-[var(--text-primary)] tracking-tight">
              {project.name}
            </h3>
            <p className="text-xs font-mono text-[var(--text-muted)] mt-0.5">
              {project.subtitle}
            </p>
          </div>
          <span
            className={`shrink-0 px-2.5 py-1 rounded-full text-xs font-mono font-medium border ${
              statusStyles[project.statusTone] || statusStyles.secondary
            }`}
          >
            {project.status}
          </span>
        </div>

        {/* Description */}
        <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-4">
          {project.description}
        </p>

        {/* Problem Solved */}
        <div className="mb-4 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)] p-3.5">
          <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent)] mb-1">
            Problem &amp; Objective
          </p>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
            {project.problem}
          </p>
        </div>

        {/* Key Architecture / Features */}
        <div className="mb-5">
          <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)] mb-2">
            Key Highlights
          </p>
          <ul className="space-y-1.5">
            {project.features.map((feat, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2 text-xs sm:text-sm text-[var(--text-secondary)] leading-snug"
              >
                <span className="text-[var(--accent)] mt-0.5 font-mono" aria-hidden="true">
                  ›
                </span>
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Footer: Tech tags + Links */}
      <div className="pt-4 border-t border-[var(--border-subtle)] space-y-4">
        <div className="flex flex-wrap gap-1.5">
          {project.tech.map((techName) => (
            <span
              key={techName}
              className="px-2.5 py-1 rounded-md text-xs font-mono bg-[var(--bg-subtle)] text-[var(--text-primary)] border border-[var(--border-subtle)]"
            >
              {techName}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors"
            >
              <GitHubIcon className="w-4 h-4" />
              <span>Source Code</span>
              <ArrowUpRightIcon className="w-3.5 h-3.5" />
            </a>
          ) : (
            <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[var(--text-muted)]">
              <GitHubIcon className="w-3.5 h-3.5 opacity-70" />
              <span>Repository link upon request</span>
            </span>
          )}

          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs sm:text-sm font-medium text-[var(--accent)] hover:underline"
            >
              <span>Live Demo</span>
              <ArrowUpRightIcon className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </div>
    </article>
  )
}
