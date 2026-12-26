import { motion } from 'framer-motion'
import { ArrowUpRight, Award } from 'lucide-react'
import { GitHubIcon, LeetCodeIcon, LinkedInIcon } from '../components/BrandIcons'
import { SectionHeading } from '../components/SectionHeading'
import { PROFILE } from '../data/profile'
import { EASE_PREMIUM, VIEWPORT_ONCE } from '../styles/motion'

const { leetcodeSnapshot } = PROFILE

const DIFFICULTY_ROWS = [
  {
    label: 'Easy',
    count: leetcodeSnapshot.easy,
    barColor: 'bg-emerald-500',
  },
  {
    label: 'Medium',
    count: leetcodeSnapshot.medium,
    barColor: 'bg-amber-500',
  },
  {
    label: 'Hard',
    count: leetcodeSnapshot.hard,
    barColor: 'bg-rose-500',
  },
]

const PROFILE_CARDS = [
  {
    name: 'LeetCode',
    handle: `@${PROFILE.profiles.leetcode.username}`,
    url: PROFILE.profiles.leetcode.url,
    description: `${leetcodeSnapshot.milestoneLabel} problems solved practicing DSA, arrays, linked lists, trees, and problem-solving patterns.`,
    icon: LeetCodeIcon,
    cta: 'View Problem Solving',
  },
  {
    name: 'GitHub',
    handle: PROFILE.profiles.github.handle,
    url: PROFILE.profiles.github.url,
    description:
      'Public repositories with source code, READMEs, architecture diagrams, testing reports, and honest limitations.',
    icon: GitHubIcon,
    cta: 'Explore Repositories',
  },
  {
    name: 'LinkedIn',
    handle: PROFILE.profiles.linkedin.handle,
    url: PROFILE.profiles.linkedin.url,
    description:
      'Connect regarding software development, cybersecurity learning, collaborative builds, or internship opportunities.',
    icon: LinkedInIcon,
    cta: 'Connect on LinkedIn',
  },
]

export function AchievementsSection() {
  return (
    <section id="achievements" className="section-divider py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <SectionHeading
          index="05"
          eyebrow="Achievements & Coding Profiles"
          title="Consistent Practice."
          description="Verified problem-solving progress and public developer profiles. Maintained honestly without simulated live feeds."
        />

        {/* Verified LeetCode Breakdown */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.5, ease: EASE_PREMIUM }}
          className="surface-card mt-12 rounded-3xl p-6 sm:p-8"
        >
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 font-mono text-xs text-[var(--accent)]">
                <LeetCodeIcon className="h-4 w-4" />
                <span>Verified Snapshot · {leetcodeSnapshot.lastVerified}</span>
              </div>
              <div className="mt-4 flex items-baseline gap-3">
                <span className="text-5xl font-extrabold tracking-[-0.04em] tabular-nums text-[var(--ink)] sm:text-6xl">
                  {leetcodeSnapshot.milestoneLabel}
                </span>
                <span className="text-base font-medium text-[var(--ink-muted)]">
                  LeetCode problems solved
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[var(--ink-muted)]">
                Exact snapshot verified from{' '}
                <a
                  href={PROFILE.profiles.leetcode.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-[var(--ink)] underline decoration-[var(--line-strong)] underline-offset-4 hover:text-[var(--accent)]"
                >
                  {PROFILE.profiles.leetcode.username}
                </a>
                : {leetcodeSnapshot.totalSolved} total accepted solutions.
              </p>

              <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface-subtle)] px-3 py-1.5 text-xs font-medium text-[var(--ink-secondary)]">
                <Award className="h-3.5 w-3.5 text-[var(--accent)]" />
                <span>{leetcodeSnapshot.badges[0]}</span>
              </div>
            </div>

            <div className="space-y-4 lg:col-span-7">
              {DIFFICULTY_ROWS.map((row) => {
                const pct = Math.round((row.count / leetcodeSnapshot.totalSolved) * 100)
                return (
                  <div key={row.label} className="space-y-1.5">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium text-[var(--ink)]">{row.label}</span>
                      <span className="font-mono text-xs tabular-nums text-[var(--ink-muted)]">
                        {row.count} solved · {pct}%
                      </span>
                    </div>
                    <div className="h-2.5 w-full overflow-hidden rounded-full bg-[var(--surface-subtle)]">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${pct}%` }}
                        viewport={VIEWPORT_ONCE}
                        transition={{ duration: 0.7, ease: EASE_PREMIUM }}
                        className={`h-full rounded-full ${row.barColor}`}
                      />
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </motion.div>

        {/* Clickable Profile Cards */}
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {PROFILE_CARDS.map((profile, idx) => {
            const Icon = profile.icon
            return (
              <motion.a
                key={profile.name}
                href={profile.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: EASE_PREMIUM }}
                className="surface-card surface-card-interactive group flex h-full flex-col justify-between rounded-3xl p-6"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--surface-subtle)] text-[var(--ink)] transition-colors group-hover:bg-[var(--accent-soft)] group-hover:text-[var(--accent)]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-[var(--ink-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold tracking-[-0.02em] text-[var(--ink)]">
                    {profile.name}
                  </h3>
                  <p className="mt-0.5 font-mono text-xs text-[var(--accent)]">{profile.handle}</p>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--ink-muted)]">
                    {profile.description}
                  </p>
                </div>

                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--ink)] transition-colors group-hover:text-[var(--accent)]">
                  {profile.cta}
                </span>
              </motion.a>
            )
          })}
        </div>
      </div>
    </section>
  )
}
