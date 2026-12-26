import { ArrowUpRight } from 'lucide-react'
import { useState } from 'react'
import { ChapterHeader } from '../components/ChapterHeader'
import { PerspectiveCanvas, type PatternMode } from '../components/PerspectiveCanvas'

interface AboutSectionProps {
  motionOn: boolean
  onOpenBrief: () => void
}

interface DisciplineTab {
  id: string
  index: string
  label: string
  pattern: PatternMode
  headline: string
  copy: string
  ctaLabel: string
  ctaTarget: string
}

const TABS: DisciplineTab[] = [
  {
    id: 'build',
    index: '01 / 03',
    label: 'Build',
    pattern: 'STRUCTURE',
    headline: 'Give an idea structure.',
    copy: 'From a C++ terminal banking engine to full-stack FastAPI + SQLite applications, I enjoy turning abstract requirements into clean, working software.',
    ctaLabel: 'Explore the projects',
    ctaTarget: 'projects',
  },
  {
    id: 'secure',
    index: '02 / 03',
    label: 'Secure',
    pattern: 'RIPPLES',
    headline: 'Question every boundary.',
    copy: 'Prompt injection checks, PII redaction, role-based access control, packet inspection rules — I study where software breaks and document the gaps openly.',
    ctaLabel: 'Try the AI Security Lab',
    ctaTarget: 'labs',
  },
  {
    id: 'solve',
    index: '03 / 03',
    label: 'Solve',
    pattern: 'CONSTELLATION',
    headline: 'Build fundamentals daily.',
    copy: 'Practicing C++, STL, linked lists, OOP, and algorithms with 102 verified LeetCode solutions and the 50 Days Badge 2026.',
    ctaLabel: 'See practice & stats',
    ctaTarget: 'achievements',
  },
]

export function AboutSection({ motionOn, onOpenBrief }: AboutSectionProps) {
  const [activeIdx, setActiveIdx] = useState(0)
  const active = TABS[activeIdx]

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section id="about" className="bg-[var(--bg)] pb-24 sm:pb-32">
      <div className="container-noir">
        <ChapterHeader
          index="01"
          label="THE PERSON BEHIND THE WORK"
          rightMeta="A CONNECTED PERSPECTIVE"
        />

        {/* Upper Editorial Split */}
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Generative Canvas Card */}
          <div className="lg:col-span-6">
            <div className="mb-3 flex items-center justify-between">
              <span className="mono-label text-[var(--muted)]">
                THREE DISCIPLINES. ONE PERSPECTIVE.
              </span>
              <span className="mono-label text-[var(--accent)]">{active.index}</span>
            </div>
            <div className="relative overflow-hidden rounded-2xl border border-[var(--line)] bg-[#080808] p-4">
              <PerspectiveCanvas pattern={active.pattern} motionOn={motionOn} />
              <div className="mt-2 flex items-center justify-between border-t border-[var(--line)] pt-3">
                <span className="mono-label text-[var(--accent)]">{active.pattern}</span>
                <span className="mono-label text-[var(--muted)]">RONAK THAKUR · JIIT NOIDA</span>
              </div>
            </div>
          </div>

          {/* Manifesto Copy */}
          <div className="lg:col-span-6">
            <h2 className="serif-title text-[clamp(2.8rem,5.2vw,5rem)] text-[var(--ink)]">
              Software is
              <br />
              the starting point.
              <br />
              <em className="font-normal italic text-[var(--accent)]">Security is the point.</em>
            </h2>

            <p className="mt-6 max-w-xl text-[0.98rem] leading-[1.78] text-[var(--ink-secondary)]">
              I&apos;m a BTech Computer Science Engineering student at Jaypee Institute of
              Information Technology (JIIT), Noida, based in Faridabad. I connect core programming,
              systems fundamentals, and hands-on cybersecurity projects on my path toward becoming
              an AI Security Engineer.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={onOpenBrief}
                className="editorial-link text-sm font-medium"
              >
                <span>Read the 30s brief</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <p className="mono-label mt-8 border-t border-[var(--line)] pt-5 text-[var(--muted)]">
              SYSTEMS MIND. SECURITY INSTINCT. BUILDER&apos;S DISCIPLINE.
            </p>
          </div>
        </div>

        {/* Signature 3-Tab Rectangular Perspective Switcher */}
        <div className="mt-14">
          <div
            role="tablist"
            aria-label="Choose a perspective"
            className="grid grid-cols-3 border border-[var(--line)]"
          >
            {TABS.map((tab, idx) => {
              const isActive = idx === activeIdx
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIdx(idx)}
                  className={`relative z-10 flex cursor-pointer items-center justify-between px-4 py-4 text-left text-sm font-medium transition-colors sm:px-6 sm:py-5 sm:text-base ${
                    idx > 0 ? 'border-l border-[var(--line)]' : ''
                  } ${
                    isActive
                      ? 'bg-[var(--ink)] text-[#030303]'
                      : 'bg-transparent text-[var(--ink-secondary)] hover:bg-white/[0.04] hover:text-[var(--ink)]'
                  }`}
                >
                  <span className="font-display text-xl sm:text-2xl">{tab.label}</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" />
                </button>
              )
            })}
          </div>

          <div className="flex flex-col justify-between gap-6 border border-t-0 border-[var(--line)] bg-[#080808] p-6 sm:flex-row sm:items-end sm:p-8">
            <div className="max-w-xl">
              <h3 className="serif-title text-3xl text-[var(--ink)] sm:text-4xl">
                {active.headline}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                {active.copy}
              </p>
            </div>
            <button
              type="button"
              onClick={() => scrollTo(active.ctaTarget)}
              className="editorial-link shrink-0 text-sm font-medium"
            >
              <span>{active.ctaLabel}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
