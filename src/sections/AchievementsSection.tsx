import { ArrowUpRight } from 'lucide-react'
import { ChapterHeader } from '../components/ChapterHeader'
import { PerspectiveCanvas } from '../components/PerspectiveCanvas'
import { PROFILE } from '../data/profile'

const { leetcodeSnapshot } = PROFILE

const ROWS = [
  { label: 'Easy', count: leetcodeSnapshot.easy, color: 'bg-[#f1eee8]' },
  { label: 'Medium', count: leetcodeSnapshot.medium, color: 'bg-[#ff8c59]' },
  { label: 'Hard', count: leetcodeSnapshot.hard, color: 'bg-[#a08d7b]' },
]

export function AchievementsSection({ motionOn }: { motionOn: boolean }) {
  return (
    <section id="achievements" className="bg-[var(--bg)] pb-24 sm:pb-32">
      <div className="container-noir">
        <ChapterHeader
          index="04"
          label="THE WORK, MULTIPLIED"
          rightMeta="PRACTICE. RIGOR. PROOF."
        />

        <h2 className="serif-title text-[clamp(3rem,5.8vw,5.4rem)] text-[var(--ink)]">
          Practice is a number.
          <br />
          <em className="font-normal italic">Discipline is personal.</em>
        </h2>

        {/* Hero Stat Split */}
        <div className="mt-12 grid items-end gap-10 border-b border-[var(--line)] pb-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="font-display text-[clamp(5.2rem,11vw,9.5rem)] leading-[0.88] tracking-[-0.05em] tabular-nums text-[var(--ink)]">
              {leetcodeSnapshot.totalSolved}
              <span className="text-[var(--accent)]">+</span>
            </p>
            <p className="mono-label mt-4 text-[var(--muted)]">
              VERIFIED ON {leetcodeSnapshot.lastVerified} · {leetcodeSnapshot.badges[0]}
            </p>
          </div>

          <div className="space-y-4 lg:col-span-6">
            <div className="flex flex-wrap items-end justify-between gap-2">
              <p className="font-display text-3xl text-[var(--ink)]">
                LeetCode problems solved.
              </p>
              <a
                href={PROFILE.profiles.leetcode.url}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link text-xs font-medium"
              >
                <span>{PROFILE.profiles.leetcode.username}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>

            {ROWS.map((row) => {
              const pct = Math.round((row.count / leetcodeSnapshot.totalSolved) * 100)
              return (
                <div key={row.label} className="space-y-1.5">
                  <div className="flex justify-between font-mono text-xs text-[var(--ink-secondary)]">
                    <span>{row.label}</span>
                    <span className="tabular-nums text-[var(--muted)]">
                      {row.count} · {pct}%
                    </span>
                  </div>
                  <div className="h-[3px] w-full overflow-hidden bg-white/10">
                    <div className={`h-full ${row.color}`} style={{ width: `${pct}%` }} />
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* 3-Column Metrics + Common Thread */}
        <div className="grid divide-y divide-[var(--line)] border-b border-[var(--line)] lg:grid-cols-3 lg:divide-x lg:divide-y-0">
          <div className="py-10 lg:pr-8">
            <p className="font-display text-6xl tracking-[-0.04em] tabular-nums text-[var(--ink)]">
              296
            </p>
            <p className="mt-2 text-sm text-[var(--ink-secondary)]">AI-NIDS C++ unit checks</p>
            <p className="mt-1 text-xs text-[var(--muted)]">
              Ring buffer, linked list, parser bounds, signatures &amp; pcapng reader — 0 failed.
            </p>
          </div>

          <div className="py-10 lg:px-8">
            <p className="font-display text-6xl tracking-[-0.04em] tabular-nums text-[var(--ink)]">
              289
            </p>
            <p className="mt-2 text-sm text-[var(--ink-secondary)]">HostelHub pytest passing</p>
            <p className="mt-1 text-xs text-[var(--muted)]">
              Out of 292 tests — 3 strict xfail markers documenting real injection blind spots.
            </p>
          </div>

          <div className="py-10 lg:pl-8">
            <p className="mono-label text-[var(--accent)]">THE COMMON THREAD</p>
            <p className="font-display mt-4 text-3xl leading-[1.15] text-[var(--ink)]">
              Build something real.
              <br />
              <em className="italic">Test where it breaks.</em>
              <br />
              Document what remains.
            </p>
          </div>
        </div>

        {/* Second Generative RIPPLES Module + Public Profiles */}
        <div className="mt-14 grid items-center gap-8 rounded-2xl border border-[var(--line)] bg-[#080808] p-6 sm:p-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="mono-label text-[var(--accent)]">PUBLIC PROFILES · VERIFIED LINKS</p>
            <h3 className="serif-title mt-3 text-4xl text-[var(--ink)] sm:text-5xl">
              Code in public.
              <br />
              <em className="italic">Keep learning visibly.</em>
            </h3>
            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {[
                { label: 'GitHub', sub: '@Ronakthakur22', href: PROFILE.profiles.github.url },
                { label: 'LinkedIn', sub: 'Connect', href: PROFILE.profiles.linkedin.url },
                { label: 'LeetCode', sub: '102 Solved', href: PROFILE.profiles.leetcode.url },
              ].map((p) => (
                <a
                  key={p.label}
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-xl border border-[var(--line)] bg-[#0c0c0c] p-4 transition-colors hover:border-[var(--accent)]"
                >
                  <div className="flex items-center justify-between text-sm font-medium text-[var(--ink)] group-hover:text-[var(--accent)]">
                    <span>{p.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </div>
                  <p className="mono-label mt-1 text-[var(--muted)]">{p.sub}</p>
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <PerspectiveCanvas
              pattern="RIPPLES"
              motionOn={motionOn}
              className="h-[220px] w-full sm:h-[260px]"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
