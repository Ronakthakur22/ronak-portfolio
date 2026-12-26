import { motion } from 'framer-motion'
import { Binary, Code2, Globe, Wrench } from 'lucide-react'
import { useState } from 'react'
import { SectionHeading } from '../components/SectionHeading'
import { SKILL_CATEGORIES, type SkillCategoryId } from '../data/skills'
import { EASE_PREMIUM, VIEWPORT_ONCE } from '../styles/motion'

const CATEGORY_ICONS: Record<SkillCategoryId, typeof Code2> = {
  programming: Code2,
  web: Globe,
  cs: Binary,
  tools: Wrench,
}

export function SkillsSection() {
  const [selected, setSelected] = useState<'all' | SkillCategoryId>('all')

  const visibleCategories =
    selected === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selected)

  return (
    <section id="skills" className="section-divider py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            index="02"
            eyebrow="Technical Skills"
            title="Tools & Foundations."
            description="Focused on core computer science, systems programming, and the web and security tooling used directly in my repositories."
          />

          {/* Interactive category filter */}
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="flex w-fit max-w-full shrink-0 flex-wrap gap-1 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-1 sm:rounded-full"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selected === 'all'}
              onClick={() => setSelected('all')}
              className={`rounded-xl px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors sm:rounded-full sm:px-3.5 ${
                selected === 'all'
                  ? 'bg-[var(--ink)] text-[var(--bg)]'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
              }`}
            >
              All
            </button>
            {SKILL_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={selected === cat.id}
                onClick={() => setSelected(cat.id)}
                className={`rounded-xl px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors sm:rounded-full sm:px-3.5 ${
                  selected === cat.id
                    ? 'bg-[var(--ink)] text-[var(--bg)]'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {visibleCategories.map((category, catIdx) => {
            const Icon = CATEGORY_ICONS[category.id]
            return (
              <motion.div
                key={category.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 0.45, delay: catIdx * 0.05, ease: EASE_PREMIUM }}
                className="surface-card rounded-3xl p-6 sm:p-7"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                      <Icon className="h-[18px] w-[18px]" />
                    </div>
                    <div>
                      <p className="font-mono text-[10px] font-semibold tracking-[0.14em] uppercase text-[var(--ink-muted)]">
                        {category.index}
                      </p>
                      <h3 className="text-lg font-bold tracking-[-0.02em] text-[var(--ink)]">
                        {category.title}
                      </h3>
                    </div>
                  </div>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[var(--ink-muted)]">
                  {category.description}
                </p>

                <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="rounded-xl border border-[var(--line)] bg-[var(--surface-subtle)]/70 p-3.5 transition-colors hover:border-[var(--line-strong)] hover:bg-[var(--surface)]"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-sm font-semibold text-[var(--ink)]">{skill.name}</span>
                        <span className="shrink-0 font-mono text-[10px] text-[var(--accent)]">
                          {skill.tag}
                        </span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--ink-muted)]">
                        {skill.context}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>

        <p className="mt-6 text-center font-mono text-[11px] text-[var(--ink-muted)]">
          No synthetic skill percentages — every item reflects coursework, DSA practice, or code inside my public repositories.
        </p>
      </div>
    </section>
  )
}
