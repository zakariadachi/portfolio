import { useState } from 'react'
import { PROFILE } from '../data/profile'
import { SectionHeader } from '../components/SectionHeader'
import {
  ArrowUpRightIcon,
  CheckIcon,
  CopyIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  MapPinIcon,
} from '../components/Icons'

export function ContactSection() {
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  }

  return (
    <section id="contact" className="py-16 sm:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="05"
          eyebrow="Contact"
          title="Get in touch"
          subtitle="Feel free to reach out directly by email or connect on GitHub and LinkedIn."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Email Card */}
          <div className="md:col-span-2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 flex flex-col justify-between gap-4">
            <div className="space-y-1.5">
              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--accent)]">
                <MailIcon className="w-4 h-4" />
                <span>Direct Email</span>
              </span>
              <p className="font-display text-lg sm:text-xl font-bold text-[var(--text-primary)] break-all">
                {PROFILE.email}
              </p>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
                Preferred channel for Java Backend &amp; Full Stack opportunities.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[var(--accent-primary)] text-white text-xs sm:text-sm font-semibold hover:opacity-95 transition-opacity"
              >
                <MailIcon className="w-4 h-4" />
                <span>Send Email</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-subtle)] text-xs sm:text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent)]/50 transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <CheckIcon className="w-4 h-4 text-emerald-500" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <CopyIcon className="w-4 h-4" />
                    <span>Copy Address</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* GitHub */}
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 flex flex-col justify-between gap-4 hover:border-[var(--accent)]/50 transition-colors"
          >
            <div className="flex items-center justify-between text-[var(--text-secondary)]">
              <GitHubIcon className="w-6 h-6 text-[var(--text-primary)]" />
              <ArrowUpRightIcon className="w-4 h-4 group-hover:text-[var(--accent)] transition-colors" />
            </div>
            <div>
              <p className="font-display font-bold text-[var(--text-primary)]">GitHub</p>
              <p className="text-xs font-mono text-[var(--text-muted)] mt-0.5">
                {PROFILE.githubHandle}
              </p>
            </div>
          </a>

          {/* LinkedIn & Location */}
          <div className="flex flex-col gap-4">
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex-1 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 flex items-center justify-between gap-3 hover:border-[var(--accent)]/50 transition-colors"
            >
              <div className="flex items-center gap-3 min-w-0">
                <LinkedInIcon className="w-5 h-5 text-[var(--accent)] shrink-0" />
                <div className="min-w-0">
                  <p className="font-display font-bold text-sm text-[var(--text-primary)]">LinkedIn</p>
                  <p className="text-xs font-mono text-[var(--text-muted)] truncate">
                    {PROFILE.linkedinHandle}
                  </p>
                </div>
              </div>
              <ArrowUpRightIcon className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[var(--accent)] shrink-0" />
            </a>

            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 flex items-center gap-3">
              <MapPinIcon className="w-5 h-5 text-[var(--accent)] shrink-0" />
              <div>
                <p className="font-display font-bold text-sm text-[var(--text-primary)]">Location</p>
                <p className="text-xs font-mono text-[var(--text-muted)]">{PROFILE.location}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
