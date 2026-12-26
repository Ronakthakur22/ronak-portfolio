import { PROFILE } from '../data/profile'

export function ProofStrip() {
  return (
    <section
      id="proof"
      aria-label="Key highlights"
      className="border-y border-[var(--line)] bg-[var(--surface-subtle)]"
    >
      <div className="container-noir grid divide-y divide-[var(--line)] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        <div className="py-7 sm:pr-8">
          <p className="font-display text-[2.6rem] leading-none tracking-[-0.04em] tabular-nums text-[var(--ink)]">
            {PROFILE.leetcodeSnapshot.totalSolved}
            <span className="text-[var(--accent)]">+</span>
          </p>
          <p className="mt-2 text-xs text-[var(--muted)]">
            LeetCode problems solved ({PROFILE.leetcodeSnapshot.easy}E /{' '}
            {PROFILE.leetcodeSnapshot.medium}M / {PROFILE.leetcodeSnapshot.hard}H)
          </p>
        </div>

        <div className="py-7 sm:px-8">
          <p className="font-display text-[2.6rem] leading-none tracking-[-0.04em] tabular-nums text-[var(--ink)]">
            03
          </p>
          <p className="mt-2 text-xs text-[var(--muted)]">
            Featured projects on GitHub (AI-NIDS, HostelHub, Smart Banking)
          </p>
        </div>

        <div className="py-7 sm:pl-8">
          <p className="font-display text-[2.6rem] leading-none tracking-[-0.04em] tabular-nums text-[var(--ink)]">
            {PROFILE.education.graduationYear}
          </p>
          <p className="mt-2 text-xs text-[var(--muted)]">
            BTech CSE ({PROFILE.education.batch}) · JIIT Noida
          </p>
        </div>
      </div>
    </section>
  )
}
