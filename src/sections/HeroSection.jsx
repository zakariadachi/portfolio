import { PROFILE } from '../data/profile'
import { TerminalWidget } from '../components/TerminalWidget'
import {
  ArrowUpRightIcon,
  DownloadIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  MapPinIcon,
} from '../components/Icons'

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative pt-12 pb-16 sm:pt-16 sm:pb-24 border-b border-[var(--border-subtle)]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Primary Recruiter-First Presentation */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex flex-wrap items-center gap-2 px-3 py-1 rounded-full bg-[var(--accent-soft)] border border-[var(--accent)]/25 text-xs font-mono text-[var(--accent)]">
              <span>{PROFILE.educationBadge}</span>
              {PROFILE.availability.confirmed && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{PROFILE.availability.label}</span>
                </>
              )}
            </div>

            <div className="space-y-3">
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[var(--text-primary)] leading-[1.12]">
                Hi, I&apos;m {PROFILE.name}
              </h1>
              <p className="font-display text-lg sm:text-xl font-semibold text-[var(--accent)]">
                {PROFILE.role}
              </p>
            </div>

            <p className="text-base text-[var(--text-secondary)] leading-relaxed max-w-xl">
              {PROFILE.heroPitch}
            </p>

            {/* Primary CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[var(--accent-primary)] text-white text-sm font-semibold hover:opacity-95 transition-opacity"
              >
                <span>View Projects</span>
                <ArrowUpRightIcon className="w-4 h-4" />
              </a>

              <a
                href={PROFILE.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] text-sm font-semibold hover:border-[var(--accent)]/50 transition-colors"
              >
                <DownloadIcon className="w-4 h-4" />
                <span>Download CV</span>
              </a>
            </div>

            {/* Meta Info & Direct Social Links */}
            <div className="pt-3 flex flex-wrap items-center gap-x-5 gap-y-2.5 text-sm text-[var(--text-secondary)]">
              <span className="inline-flex items-center gap-1.5">
                <MapPinIcon className="w-4 h-4 text-[var(--accent)]" />
                <span>{PROFILE.location}</span>
              </span>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[var(--text-primary)] transition-colors"
              >
                <GitHubIcon className="w-4 h-4" />
                <span>GitHub</span>
              </a>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[var(--text-primary)] transition-colors"
              >
                <LinkedInIcon className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>

              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-1.5 hover:text-[var(--text-primary)] transition-colors"
              >
                <MailIcon className="w-4 h-4" />
                <span>{PROFILE.email}</span>
              </a>
            </div>
          </div>

          {/* Interactive Signature Terminal (Secondary) */}
          <div className="lg:col-span-6">
            <TerminalWidget />
            <p className="mt-2.5 text-center lg:text-right font-mono text-[11px] text-[var(--text-muted)]">
              Interactive signature terminal · Try <code className="text-[var(--accent)]">help</code>,{' '}
              <code className="text-[var(--accent)]">projects</code>, or{' '}
              <code className="text-[var(--accent)]">ai</code>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
