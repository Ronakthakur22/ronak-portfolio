import { motion } from 'framer-motion'
import { BookOpen, Code2, GraduationCap, PlusCircle } from 'lucide-react'
import { SectionHeading } from '../components/SectionHeading'
import { TIMELINE_ENTRIES, type TimelineKind } from '../data/timeline'
import { EASE_PREMIUM, VIEWPORT_ONCE } from '../styles/motion'

const KIND_ICON: Record<TimelineKind, typeof GraduationCap> = {
  education: GraduationCap,
  projects: Code2,
  learning: BookOpen,
  future: PlusCircle,
}

export function ExperienceSection() {
  return (
    <section id="experience" className="section-divider py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <SectionHeading
          index="04"
          eyebrow="Experience & Journey"
          title="Learning Path & Milestones."
          description="An honest record of where I am today, what I am actively building, and open slots ready for future internships and certifications."
        />

        <div className="relative mt-14">
          {/* Vertical hairline rail */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-5 w-px bg-[var(--line)] sm:left-6"
          />

          <div className="space-y-6">
            {TIMELINE_ENTRIES.map((entry, idx) => {
              const Icon = KIND_ICON[entry.kind]
              const isFuture = entry.kind === 'future'
              const isCurrent = entry.kind === 'education'

              return (
                <motion.div
                  key={entry.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{ duration: 0.45, delay: idx * 0.06, ease: EASE_PREMIUM }}
                  className="relative pl-14 sm:pl-16"
                >
                  {/* Node marker */}
                  <div
                    className={`absolute top-5 left-0 flex h-10 w-10 items-center justify-center rounded-full border sm:left-1 ${
                      isCurrent
                        ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                        : isFuture
                          ? 'border-dashed border-[var(--line-strong)] bg-[var(--bg)] text-[var(--ink-muted)]'
                          : 'border-[var(--line-strong)] bg-[var(--surface)] text-[var(--ink-secondary)]'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </div>

                  <div
                    className={`rounded-2xl p-6 transition-colors ${
                      isFuture
                        ? 'border border-dashed border-[var(--line-strong)] bg-[var(--surface-subtle)]/40'
                        : 'surface-card'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs font-medium text-[var(--accent)]">
                        {entry.period}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider ${
                          isCurrent
                            ? 'bg-[var(--success-soft)] text-[var(--success)]'
                            : isFuture
                              ? 'border border-[var(--line)] bg-[var(--surface)] text-[var(--ink-muted)]'
                              : 'bg-[var(--surface-subtle)] text-[var(--ink-muted)]'
                        }`}
                      >
                        {entry.statusLabel}
                      </span>
                    </div>

                    <h3 className="mt-2.5 text-lg font-bold tracking-[-0.02em] text-[var(--ink)]">
                      {entry.title}
                    </h3>
                    <p className="mt-0.5 text-sm font-medium text-[var(--ink-secondary)]">
                      {entry.organization}
                    </p>
                    <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[var(--ink-muted)]">
                      {entry.description}
                    </p>

                    {entry.highlights && (
                      <div className="mt-4 flex flex-wrap gap-2">
                        {entry.highlights.map((item) => (
                          <span
                            key={item}
                            className="rounded-lg border border-[var(--line)] bg-[var(--surface-subtle)] px-2.5 py-1 font-mono text-[11px] text-[var(--ink-secondary)]"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
