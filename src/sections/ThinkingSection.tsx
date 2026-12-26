import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Minus, Plus } from 'lucide-react'
import { useState } from 'react'
import { ChapterHeader } from '../components/ChapterHeader'

interface ThinkingItem {
  id: string
  index: string
  eyebrow: string
  title: string
  description: string
  skills: string
  steps: [string, string, string]
  ctaLabel: string
  ctaTarget: string
}

const ITEMS: ThinkingItem[] = [
  {
    id: 'systems',
    index: '01',
    eyebrow: 'SYSTEMS & ENGINEERING',
    title: 'Build with clarity.',
    description:
      'I start with clean data structures, explicit boundaries, and predictable persistence — whether implementing flat-file C++ accounts or normalized SQLite schemas with database triggers.',
    skills: 'C++ · C · Python · JavaScript · HTML · CSS · FastAPI · Jinja2 · SQLite · SQLAlchemy',
    steps: ['Model the data & constraints', 'Structure modular logic', 'Test edge cases honestly'],
    ctaLabel: 'Explore the projects',
    ctaTarget: 'projects',
  },
  {
    id: 'security',
    index: '02',
    eyebrow: 'AI & CYBERSECURITY',
    title: 'Assume the boundary breaks.',
    description:
      'Learning AI security means inspecting both classic attack surfaces (SQLi, XSS, port scans) and modern LLM threats (prompt injection, PII leakage, unauthorized retrieval) — measuring false positives and misses openly.',
    skills: 'Network Security · Packet Parsing · Prompt Injection Defense · PII Redaction · RBAC · scikit-learn · Pytest',
    steps: ['Map the trust boundary', 'Layer deterministic & ML checks', 'Publish known limitations'],
    ctaLabel: 'Try breaking the guardrail',
    ctaTarget: 'labs',
  },
  {
    id: 'dsa',
    index: '03',
    eyebrow: 'PROBLEM SOLVING',
    title: 'Think from first principles.',
    description:
      'Solving algorithmic problems consistently builds intuition that transfers directly to real code — like custom ring buffers and doubly-linked lists inside AI-NIDS.',
    skills: 'Data Structures & Algorithms · OOP · C++ STL · Linked Lists · Git · GitHub · DBMS',
    steps: ['Break down constraints', 'Choose the right structure', 'Refine time & space complexity'],
    ctaLabel: 'See LeetCode progress',
    ctaTarget: 'achievements',
  },
]

export function ThinkingSection() {
  const [activeIdx, setActiveIdx] = useState(0)
  const active = ITEMS[activeIdx]

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section id="skills" className="bg-[var(--bg)] pb-24 sm:pb-32">
      <div className="container-noir">
        <ChapterHeader
          index="03"
          label="HOW I THINK & WORK"
          rightMeta="DEPTH MEETS PERSPECTIVE"
        />

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Workflow Column */}
          <div className="lg:col-span-5">
            <h2 className="serif-title text-[clamp(3rem,5.2vw,4.8rem)] text-[var(--ink)]">
              How I work.
              <br />
              <em className="font-normal italic">From problem to proof.</em>
            </h2>
            <p className="mt-4 text-sm text-[var(--muted)]">
              Choose a discipline. Follow the thinking.
            </p>

            <p className="mono-label mt-10 text-[var(--accent)]">{active.eyebrow}</p>

            {/* Vertical connected 3-step node list */}
            <ol className="relative mt-5 space-y-5 pl-1">
              <span
                aria-hidden="true"
                className="absolute top-3 bottom-3 left-[15px] w-px bg-[var(--line)]"
              />
              {active.steps.map((step, i) => (
                <li key={step} className="relative flex items-center gap-4">
                  <span
                    className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border font-mono text-[10px] ${
                      i === 0
                        ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                        : 'border-[var(--line-strong)] bg-[var(--bg)] text-[var(--ink-secondary)]'
                    }`}
                  >
                    0{i + 1}
                  </span>
                  <span className="text-sm font-medium text-[var(--ink)]">{step}</span>
                </li>
              ))}
            </ol>

            <button
              type="button"
              onClick={() => scrollTo(active.ctaTarget)}
              className="editorial-link mt-10 text-sm font-medium"
            >
              <span>{active.ctaLabel}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Right Interactive Discipline Accordion */}
          <div className="divide-y divide-[var(--line)] border-y border-[var(--line)] lg:col-span-7">
            {ITEMS.map((item, idx) => {
              const expanded = idx === activeIdx
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    aria-expanded={expanded}
                    className="flex w-full items-start justify-between gap-4 py-7 text-left transition-colors"
                  >
                    <div>
                      <span
                        className={`mono-label ${
                          expanded ? 'text-[var(--accent)]' : 'text-[var(--muted)]'
                        }`}
                      >
                        {item.index} / {item.eyebrow}
                      </span>
                      <h3 className="serif-title mt-2 text-3xl text-[var(--ink)] sm:text-[2.6rem]">
                        {item.title}
                      </h3>
                    </div>
                    <span className="mt-2 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--line)] text-[var(--ink)]">
                      {expanded ? <Minus className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {expanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="pb-8">
                          <p className="max-w-xl text-sm leading-[1.78] text-[var(--ink-secondary)]">
                            {item.description}
                          </p>
                          <p className="mt-5 border-l-2 border-[var(--accent)] pl-4 font-mono text-xs leading-relaxed text-[var(--ink)]">
                            {item.skills}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
