import { ArrowUp, ArrowUpRight } from 'lucide-react'
import { PROFILE } from '../data/profile'

const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="border-t border-[var(--line)] bg-[var(--bg)] pb-12">
      <div className="container-noir pt-12">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <p className="font-display text-[clamp(2.4rem,5vw,4rem)] leading-none tracking-[-0.04em] text-[var(--ink)]">
            {PROFILE.name}
            <span className="text-[var(--accent)]">.</span>
          </p>

          <div className="flex flex-wrap items-center gap-6">
            <a
              href={PROFILE.profiles.github.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm text-[var(--ink-secondary)] transition-colors hover:text-[var(--accent)]"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={PROFILE.profiles.linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm text-[var(--ink-secondary)] transition-colors hover:text-[var(--accent)]"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={PROFILE.profiles.leetcode.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm text-[var(--ink-secondary)] transition-colors hover:text-[var(--accent)]"
            >
              <span>LeetCode</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="Back to top"
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[var(--line-strong)] text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--accent-ink)]"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--line)] pt-6">
          <span className="mono-label text-[var(--muted)]">
            © {CURRENT_YEAR} {PROFILE.name.toUpperCase()}
          </span>
          <span className="mono-label text-[var(--muted)]">
            {PROFILE.location.toUpperCase()} · {PROFILE.education.shortInstitution.toUpperCase()}
          </span>
        </div>
      </div>
    </footer>
  )
}
