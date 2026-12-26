import { useLocation, useNavigate } from 'react-router-dom'
import { NAV_ITEMS, PROFILE } from '../data/profile'
import { GitHubIcon, LeetCodeIcon, LinkedInIcon } from './BrandIcons'

const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {
  const location = useLocation()
  const navigate = useNavigate()

  const handleJump = (id: string) => {
    if (location.pathname === '/') {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    } else {
      navigate(id === 'home' ? '/' : `/#${id}`)
    }
  }

  return (
    <footer className="border-t border-[var(--line)] bg-[var(--surface-subtle)]/50">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <p className="text-xl font-extrabold tracking-[-0.05em] text-[var(--ink)]">
              RT<span className="text-[var(--accent)]">.</span>
            </p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-[var(--ink-muted)]">
              {PROFILE.name} — {PROFILE.education.shortDegree} student at{' '}
              {PROFILE.education.shortInstitution}, building practical software and exploring AI
              security.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[var(--ink-muted)]">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleJump(item.id)}
                className="transition-colors hover:text-[var(--ink)]"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-[var(--line)] pt-6 sm:flex-row sm:items-center">
          <p className="font-mono text-xs text-[var(--ink-muted)]">
            © {CURRENT_YEAR} {PROFILE.name} · {PROFILE.availability}
          </p>
          <div className="flex items-center gap-3">
            <a
              href={PROFILE.profiles.github.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--surface)] text-[var(--ink-muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.profiles.linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--surface)] text-[var(--ink-muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.profiles.leetcode.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LeetCode profile"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--surface)] text-[var(--ink-muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <LeetCodeIcon className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
