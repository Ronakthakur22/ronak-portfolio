import { ArrowUpRight } from 'lucide-react'
import { PROFILE } from '../data/profile'

export function ProofStrip() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section
      id="proof"
      aria-label="Verified highlights"
      className="border-y border-[var(--line)] bg-[#101010]/95"
    >
      <div className="container-noir grid divide-y divide-[var(--line)] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-[1.15fr_1.2fr_1.2fr_1fr] lg:divide-x">
        <div className="py-7 sm:pr-6">
          <p className="font-display text-[2.45rem] leading-none tracking-[-0.04em] tabular-nums text-[var(--ink)]">
            {PROFILE.leetcodeSnapshot.totalSolved}
            <span className="text-[var(--accent)]">+</span>
          </p>
          <p className="mt-2 text-xs leading-relaxed text-[var(--muted)]">
            LeetCode problems solved ({PROFILE.leetcodeSnapshot.easy}E /{' '}
            {PROFILE.leetcodeSnapshot.medium}M / {PROFILE.leetcodeSnapshot.hard}H)
          </p>
        </div>

        <div className="py-7 sm:px-6">
          <p className="font-display text-[2.45rem] leading-none tracking-[-0.04em] tabular-nums text-[var(--ink)]">
            296<span className="text-[var(--accent)]">/296</span>
          </p>
          <p className="mt-2 text-xs leading-relaxed text-[var(--muted)]">
            AI-NIDS C++17 unit checks passing (0 failed)
          </p>
        </div>

        <div className="py-7 sm:px-6">
          <p className="font-display text-[2.45rem] leading-none tracking-[-0.04em] tabular-nums text-[var(--ink)]">
            289<span className="text-[var(--accent)]">/292</span>
          </p>
          <p className="mt-2 text-xs leading-relaxed text-[var(--muted)]">
            HostelHub AI Secure pytest suite (3 strict xfail)
          </p>
        </div>

        <button
          type="button"
          onClick={() => scrollTo('projects')}
          className="group flex flex-col justify-center py-7 text-left transition-colors hover:text-[var(--accent)] sm:pl-6"
        >
          <span className="mono-label text-[var(--ink-secondary)] group-hover:text-[var(--accent)]">
            THE WORK.
          </span>
          <span className="mono-label mt-1 inline-flex items-center gap-1.5 text-[var(--muted)] group-hover:text-[var(--ink)]">
            <span>REAL CODE. REAL TESTS.</span>
            <ArrowUpRight className="h-3 w-3" />
          </span>
        </button>
      </div>
    </section>
  )
}
