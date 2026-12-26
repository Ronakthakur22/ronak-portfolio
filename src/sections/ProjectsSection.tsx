import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Image as ImageIcon, Minus, Play, Plus } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ChapterHeader } from '../components/ChapterHeader'
import { PacketReplayVisualizer } from '../components/PacketReplayVisualizer'
import { PROFILE } from '../data/profile'
import { PROJECT_FILTERS, PROJECTS, type ProjectCategory } from '../data/projects'

export function ProjectsSection() {
  const [filter, setFilter] = useState<'All' | ProjectCategory>('All')
  const [mediaTab, setMediaTab] = useState<'screenshot' | 'replay'>('screenshot')
  const [expandedSlug, setExpandedSlug] = useState<string | null>(null)

  const filtered =
    filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.categories.includes(filter))

  const flagship = filtered.find((p) => p.featured)
  const secondary = filtered.filter((p) => !p.featured)

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section id="projects" className="bg-[var(--bg)] pb-20 sm:pb-24">
      <div className="container-noir">
        <ChapterHeader
          index="02"
          label="SELECTED WORK"
          rightMeta="BUILT. TESTED. DOCUMENTED OPENLY."
        />

        {/* Split Title Row */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <h2 className="serif-title text-[clamp(3rem,5.8vw,5.4rem)] text-[var(--ink)]">
            Ideas are a start.
            <br />
            <em className="font-normal italic">This is the work.</em>
          </h2>
          <div className="max-w-sm">
            <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
              Three public repositories sourced straight from GitHub — spanning C++17 packet
              analysis, layered AI application security, and full-stack software.
            </p>
          </div>
        </div>

        {/* Filter Pills (exact reference style: #f1eee8 active, hairline inactive) */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--line)] pb-6">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
            {PROJECT_FILTERS.map((item) => {
              const active = filter === item
              const count =
                item === 'All'
                  ? PROJECTS.length
                  : PROJECTS.filter((p) => p.categories.includes(item)).length
              return (
                <button
                  key={item}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(item)}
                  className={`inline-flex h-9 items-center gap-2 rounded-full border px-4 text-xs font-medium transition-colors ${
                    active
                      ? 'border-[var(--ink)] bg-[var(--ink)] text-[#030303]'
                      : 'border-[var(--line)] text-[var(--ink-secondary)] hover:border-[var(--line-strong)] hover:text-[var(--ink)]'
                  }`}
                >
                  <span>{item}</span>
                  <span className="font-mono text-[10px] opacity-70">0{count}</span>
                </button>
              )
            })}
          </div>
          <span className="mono-label text-[var(--muted)]">
            0{filtered.length} SELECTED {filtered.length === 1 ? 'PROJECT' : 'PROJECTS'}
          </span>
        </div>

        {/* Featured Card 01 — Browser Mockup Horizontal Split */}
        {flagship && (
          <article className="mt-12 grid items-center gap-8 border-b border-[var(--line)] pb-14 lg:grid-cols-12 lg:gap-12">
            {/* Left Framed Browser Artwork */}
            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-2xl border border-[var(--line-bronze)] bg-[#0b0b0b]">
                {/* Browser chrome bar */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--line)] bg-[#101010] px-4 py-2.5">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
                    <span className="ml-2 font-mono text-[11px] text-[var(--muted)]">
                      github.com/Ronakthakur22/ai-nids
                    </span>
                  </div>
                  <div className="flex items-center gap-1 rounded-full border border-[var(--line)] bg-[#080808] p-0.5">
                    <button
                      type="button"
                      onClick={() => setMediaTab('screenshot')}
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-mono text-[10px] transition-colors ${
                        mediaTab === 'screenshot'
                          ? 'bg-[var(--ink)] text-[#030303]'
                          : 'text-[var(--muted)] hover:text-[var(--ink)]'
                      }`}
                    >
                      <ImageIcon className="h-2.5 w-2.5" />
                      <span>Screenshot</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setMediaTab('replay')}
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-mono text-[10px] transition-colors ${
                        mediaTab === 'replay'
                          ? 'bg-[var(--accent)] text-[#030303]'
                          : 'text-[var(--muted)] hover:text-[var(--ink)]'
                      }`}
                    >
                      <Play className="h-2.5 w-2.5" />
                      <span>Replay</span>
                    </button>
                  </div>
                </div>

                <div className="p-3 sm:p-4">
                  {mediaTab === 'screenshot' && flagship.screenshot ? (
                    <Link to={`/projects/${flagship.slug}`} className="block overflow-hidden rounded-xl border border-[var(--line)]">
                      <img
                        src={flagship.screenshot.src}
                        alt={flagship.screenshot.alt}
                        loading="lazy"
                        className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 hover:scale-[1.015]"
                      />
                    </Link>
                  ) : (
                    <PacketReplayVisualizer />
                  )}
                </div>

                <div className="flex items-center justify-between border-t border-[var(--line)] px-4 py-2.5">
                  <span className="mono-label text-[var(--muted)]">
                    {mediaTab === 'screenshot'
                      ? 'SIMULATED DEMO SNAPSHOT · REPO SCREENSHOT'
                      : 'INTERACTIVE LOOPBACK & RULE TEST REPLAY'}
                  </span>
                  <Link
                    to={`/projects/${flagship.slug}`}
                    aria-label="Open AI-NIDS case study"
                    className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[var(--line)] text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[#030303]"
                  >
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Right Editorial Narrative */}
            <div className="lg:col-span-5">
              <p className="mono-label text-[var(--accent)]">
                {flagship.order} · {flagship.categoryLabel}
              </p>
              <h3 className="serif-title mt-4 text-[clamp(2.2rem,3.6vw,3.4rem)] text-[var(--ink)]">
                <Link
                  to={`/projects/${flagship.slug}`}
                  className="transition-colors hover:text-[var(--accent)]"
                >
                  {flagship.title}
                </Link>
              </h3>
              <p className="mt-4 text-sm leading-[1.78] text-[var(--ink-secondary)]">
                {flagship.shortDescription}
              </p>

              <p className="mono-label mt-5 text-[var(--muted)]">
                {flagship.techStack.slice(0, 5).join(' · ')}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-6">
                <Link to={`/projects/${flagship.slug}`} className="editorial-link text-sm font-medium">
                  <span>Explore the story</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
                <a
                  href={flagship.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mono-label text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
                >
                  SOURCE CODE ↗
                </a>
              </div>
            </div>
          </article>
        )}

        {/* Secondary Cards 02 & 03 */}
        {secondary.length > 0 && (
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {secondary.map((project) => (
              <article
                key={project.slug}
                className="group flex flex-col justify-between rounded-2xl border border-[var(--line)] bg-[#080808] p-6 transition-colors hover:border-[var(--line-strong)] sm:p-8"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="mono-label text-[var(--accent)]">
                      {project.order} · {project.categoryLabel}
                    </span>
                    <span className="mono-label text-[var(--muted)]">{project.status}</span>
                  </div>

                  <h3 className="serif-title mt-5 text-3xl text-[var(--ink)] sm:text-[2.45rem]">
                    <Link
                      to={`/projects/${project.slug}`}
                      className="transition-colors hover:text-[var(--accent)]"
                    >
                      {project.title}
                    </Link>
                  </h3>

                  <p className="mt-4 text-sm leading-[1.75] text-[var(--ink-secondary)]">
                    {project.shortDescription}
                  </p>

                  {project.metrics && (
                    <div className="mt-6 grid grid-cols-2 gap-3 border-y border-[var(--line)] py-4">
                      {project.metrics.slice(0, 2).map((m) => (
                        <div key={m.label}>
                          <p className="font-display text-2xl text-[var(--ink)]">{m.value}</p>
                          <p className="text-[11px] text-[var(--muted)]">{m.label}</p>
                        </div>
                      ))}
                    </div>
                  )}

                  <p className="mono-label mt-5 text-[var(--muted)]">
                    {project.techStack.slice(0, 5).join(' · ')}
                  </p>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-6">
                  <Link
                    to={`/projects/${project.slug}`}
                    className="editorial-link text-sm font-medium"
                  >
                    <span>Explore the story</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mono-label text-[var(--muted)] hover:text-[var(--accent)]"
                  >
                    GITHUB ↗
                  </a>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mono-label text-[var(--accent)] hover:underline"
                    >
                      LIVE DEMO ↗
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Expandable Technical Notes Rows (mirrors "Inside the interview project +") */}
        <div className="mt-14">
          <p className="mono-label mb-4 text-[var(--muted)]">MORE TECHNICAL DEPTH</p>
          <div className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
            {PROJECTS.map((project) => {
              const isOpen = expandedSlug === project.slug
              return (
                <div key={project.slug}>
                  <button
                    type="button"
                    onClick={() => setExpandedSlug(isOpen ? null : project.slug)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-[var(--accent)]"
                  >
                    <div className="flex flex-wrap items-baseline gap-x-5 gap-y-1">
                      <span className="mono-label text-[var(--muted)]">
                        {project.order} / REPO NOTES
                      </span>
                      <span className="font-display text-2xl text-[var(--ink)] sm:text-[1.9rem]">
                        Inside {project.shortTitle}
                      </span>
                    </div>
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--line)] text-[var(--ink)]">
                      {isOpen ? <Minus className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="grid gap-6 pb-6 sm:grid-cols-2">
                          <div>
                            <p className="mono-label text-[var(--accent)]">ARCHITECTURE</p>
                            <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                              {project.architectureNote}
                            </p>
                            <Link
                              to={`/projects/${project.slug}`}
                              className="editorial-link mt-4 text-xs font-medium"
                            >
                              <span>Read full case study &amp; code</span>
                              <ArrowUpRight className="h-3 w-3" />
                            </Link>
                          </div>
                          <div>
                            <p className="mono-label text-[var(--warning)]">KNOWN LIMITATIONS</p>
                            <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-[var(--muted)]">
                              {project.limitations.slice(0, 3).map((lim) => (
                                <li key={lim}>— {lim}</li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>
        </div>

        {/* Chapter Index Strip */}
        <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4">
          <a
            href={PROFILE.profiles.github.url}
            target="_blank"
            rel="noopener noreferrer"
            className="editorial-link text-sm text-[var(--ink-secondary)]"
          >
            <span>All repositories</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <button
            type="button"
            onClick={() => scrollTo('labs')}
            className="editorial-link text-sm text-[var(--ink-secondary)]"
          >
            <span>AI Security Lab</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => scrollTo('labs')}
            className="editorial-link text-sm text-[var(--ink-secondary)]"
          >
            <span>Interactive Terminal</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => scrollTo('resume')}
            className="editorial-link text-sm text-[var(--ink-secondary)]"
          >
            <span>Curriculum Vitae</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </section>
  )
}
