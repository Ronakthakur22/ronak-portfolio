import { ArrowUpRight } from 'lucide-react'
import { ChapterHeader } from '../components/ChapterHeader'
import { PROFILE } from '../data/profile'
import { SKILL_CATEGORIES } from '../data/skills'

const { leetcodeSnapshot } = PROFILE

const DIFFICULTY = [
  { label: 'Easy', count: leetcodeSnapshot.easy, color: 'bg-[var(--ink)]' },
  { label: 'Medium', count: leetcodeSnapshot.medium, color: 'bg-[var(--accent)]' },
  { label: 'Hard', count: leetcodeSnapshot.hard, color: 'bg-[var(--bar-secondary)]' },
]

export function SkillsSection() {
  return (
    <section id="skills" className="bg-[var(--bg)] pb-24 sm:pb-28">
      <div className="container-noir">
        <ChapterHeader
          index="03"
          label="TECHNICAL SKILLS"
          rightMeta="LANGUAGES, CS & TOOLING"
        />

        <h2 className="serif-title text-[clamp(2.8rem,5vw,4.6rem)] text-[var(--ink)]">
          Core <em className="font-normal italic">capabilities.</em>
        </h2>

        {/* Scannable 4-Column Hairline Grid (no hidden accordions) */}
        <div className="mt-10 grid divide-y divide-[var(--line)] border-y border-[var(--line)] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {SKILL_CATEGORIES.map((category, idx) => (
            <div
              key={category.id}
              className={`py-7 ${
                idx === 0
                  ? 'lg:pr-6'
                  : idx === 3
                    ? 'lg:pl-6'
                    : 'lg:px-6'
              } ${idx >= 2 ? 'sm:border-t sm:border-[var(--line)] lg:border-t-0' : ''} ${
                idx % 2 === 1 ? 'sm:border-l sm:border-[var(--line)] sm:pl-6 lg:pl-6' : ''
              }`}
            >
              <p className="mono-label text-[var(--accent)]">
                {category.index} / {category.title}
              </p>
              <ul className="mt-4 space-y-2 text-sm text-[var(--ink)]">
                {category.skills.map((skill) => (
                  <li key={skill.name} className="flex items-baseline justify-between gap-2">
                    <span className="font-medium">{skill.name}</span>
                    <span className="font-mono text-[10px] text-[var(--muted)]">{skill.tag}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Verified LeetCode Row */}
        <div className="surface-card mt-8 grid items-center gap-8 rounded-2xl p-6 sm:p-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="mono-label text-[var(--accent)]">
              PROBLEM SOLVING · VERIFIED {leetcodeSnapshot.lastVerified}
            </p>
            <div className="mt-2 flex items-baseline gap-3">
              <span className="font-display text-5xl tracking-[-0.04em] tabular-nums text-[var(--ink)] sm:text-6xl">
                {leetcodeSnapshot.totalSolved}
                <span className="text-[var(--accent)]">+</span>
              </span>
              <span className="text-sm text-[var(--ink-secondary)]">LeetCode solved</span>
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-[var(--muted)]">
              <span>{leetcodeSnapshot.badges[0]}</span>
              <a
                href={PROFILE.profiles.leetcode.url}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link text-xs font-medium"
              >
                <span>{PROFILE.profiles.leetcode.username}</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3 lg:col-span-7">
            {DIFFICULTY.map((row) => {
              const pct = Math.round((row.count / leetcodeSnapshot.totalSolved) * 100)
              return (
                <div key={row.label}>
                  <div className="flex items-baseline justify-between text-xs">
                    <span className="font-medium text-[var(--ink)]">{row.label}</span>
                    <span className="font-mono tabular-nums text-[var(--muted)]">{row.count}</span>
                  </div>
                  <div className="mt-2 h-[3px] w-full overflow-hidden bg-[var(--bar-track)]">
                    <div className={`h-full ${row.color}`} style={{ width: `${pct}%` }} />
                  </div>
                  <p className="mt-1 font-mono text-[10px] text-[var(--muted)]">{pct}%</p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
