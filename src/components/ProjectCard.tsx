import { motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, FolderCode, Image as ImageIcon, Play, Shield } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import type { ProjectItem } from '../data/projects'
import type { PortfolioMode } from '../hooks/usePortfolioMode'
import { EASE_PREMIUM, VIEWPORT_ONCE } from '../styles/motion'
import { GitHubIcon } from './BrandIcons'
import { PacketReplayVisualizer } from './PacketReplayVisualizer'
import { SpotlightCard } from './SpotlightCard'

interface ProjectCardProps {
  project: ProjectItem
  index: number
  mode?: PortfolioMode
}

const MODULE_PATHS: Record<string, string[]> = {
  'ai-nids': ['cpp/src/ring_buffer.hpp', 'cpp/src/flow_table.cpp', 'ainids/detector.py'],
  'hostelhub-ai-secure': ['app/security/', 'app/ai/assistant.py', 'scripts/run_security_eval.py'],
  'smart-banking-system': ['banking_system_final.cpp', 'index.html'],
}

export function ProjectCard({ project, index, mode = 'recruiter' }: ProjectCardProps) {
  const [mediaTab, setMediaTab] = useState<'screenshot' | 'replay'>('screenshot')

  if (project.featured) {
    return (
      <motion.article
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={VIEWPORT_ONCE}
        transition={{ duration: 0.55, delay: index * 0.06, ease: EASE_PREMIUM }}
        className="lg:col-span-2"
      >
        <SpotlightCard
          featured
          className="group rounded-3xl p-6 transition-all duration-300 hover:shadow-[var(--shadow-md)] sm:p-8 lg:p-9"
        >
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Content column */}
            <div className="lg:col-span-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-soft)] px-3 py-1 font-mono text-[11px] font-medium text-[var(--accent)]">
                  <Shield className="h-3 w-3" />
                  {project.categoryLabel}
                </span>
                <span className="font-mono text-[11px] text-[var(--ink-muted)]">
                  {project.status}
                </span>
              </div>

              <h3 className="mt-4 text-2xl font-bold tracking-[-0.03em] text-[var(--ink)] sm:text-[1.85rem]">
                <Link
                  to={`/projects/${project.slug}`}
                  className="transition-colors hover:text-[var(--accent)]"
                >
                  {project.title}
                </Link>
              </h3>

              <p className="mt-3 text-[0.95rem] leading-relaxed text-[var(--ink-secondary)]">
                {project.shortDescription}
              </p>

              {/* Key verified features */}
              <ul className="mt-5 space-y-2 text-sm text-[var(--ink-secondary)]">
                {project.keyFeatures.slice(0, 3).map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                      aria-hidden="true"
                    />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              {/* Engineer-mode module paths */}
              {mode === 'engineer' && MODULE_PATHS[project.slug] && (
                <div className="mt-4 flex flex-wrap items-center gap-1.5">
                  <FolderCode className="h-3.5 w-3.5 text-[var(--accent)]" />
                  {MODULE_PATHS[project.slug].map((p) => (
                    <span
                      key={p}
                      className="rounded-md border border-[var(--accent)]/25 bg-[var(--accent-soft)] px-2 py-0.5 font-mono text-[10.5px] text-[var(--accent)]"
                    >
                      {p}
                    </span>
                  ))}
                </div>
              )}

              {/* Tech tags */}
              <div className="mt-5 flex flex-wrap gap-1.5">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-[var(--line)] bg-[var(--surface)] px-2.5 py-1 font-mono text-[11px] text-[var(--ink-secondary)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Actions */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  to={`/projects/${project.slug}`}
                  className="inline-flex h-10 items-center gap-2 rounded-full bg-[var(--accent)] px-5 text-sm font-semibold text-white transition-all hover:bg-[var(--accent-hover)] active:scale-[0.98]"
                >
                  <span>Case Study</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] px-4 text-sm font-medium text-[var(--ink)] transition-colors hover:border-[var(--line-strong)] hover:text-[var(--accent)]"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>Source Code</span>
                </a>
              </div>
            </div>

            {/* Tabbed media showcase: Real Screenshot OR Interactive Packet Replay */}
            <div className="lg:col-span-6">
              <div className="mb-3 flex w-fit items-center gap-1 rounded-full border border-[var(--line)] bg-[var(--surface)] p-1">
                <button
                  type="button"
                  onClick={() => setMediaTab('screenshot')}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] font-medium transition-colors ${
                    mediaTab === 'screenshot'
                      ? 'bg-[var(--ink)] text-[var(--bg)]'
                      : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                  }`}
                >
                  <ImageIcon className="h-3 w-3" />
                  <span>Dashboard</span>
                </button>
                <button
                  type="button"
                  onClick={() => setMediaTab('replay')}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] font-medium transition-colors ${
                    mediaTab === 'replay'
                      ? 'bg-[var(--accent)] text-white'
                      : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                  }`}
                >
                  <Play className="h-3 w-3" />
                  <span>Interactive Replay</span>
                </button>
              </div>

              {mediaTab === 'screenshot' && project.screenshot ? (
                <>
                  <Link
                    to={`/projects/${project.slug}`}
                    className="block overflow-hidden rounded-2xl border border-[var(--line)] bg-[#0b1220] shadow-[var(--shadow-sm)] transition-transform duration-300 group-hover:scale-[1.01]"
                  >
                    <img
                      src={project.screenshot.src}
                      alt={project.screenshot.alt}
                      loading="lazy"
                      className="aspect-[16/11] w-full object-cover object-top"
                    />
                  </Link>
                  <p className="mt-2.5 font-mono text-[10.5px] leading-relaxed text-[var(--ink-muted)]">
                    Repository screenshot (simulated demo snapshot — no live network monitored).
                  </p>
                </>
              ) : (
                <>
                  <PacketReplayVisualizer />
                  <p className="mt-2.5 font-mono text-[10.5px] leading-relaxed text-[var(--ink-muted)]">
                    Simulated step-through of real loopback &amp; rule test cases from docs/TESTING_REPORT.md.
                  </p>
                </>
              )}
            </div>
          </div>
        </SpotlightCard>
      </motion.article>
    )
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.5, delay: index * 0.06, ease: EASE_PREMIUM }}
      className="h-full"
    >
      <SpotlightCard className="surface-card-interactive group flex h-full flex-col justify-between rounded-3xl p-6 sm:p-7">
        <div className="flex h-full flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-3">
              <span className="font-mono text-[11px] font-medium text-[var(--accent)]">
                {project.order} · {project.categoryLabel}
              </span>
              <span className="rounded-full border border-[var(--line)] bg-[var(--surface-subtle)] px-2.5 py-0.5 font-mono text-[10px] text-[var(--ink-muted)]">
                {project.status}
              </span>
            </div>

            <h3 className="mt-4 text-xl font-bold tracking-[-0.025em] text-[var(--ink)] sm:text-[1.35rem]">
              <Link
                to={`/projects/${project.slug}`}
                className="transition-colors hover:text-[var(--accent)]"
              >
                {project.title}
              </Link>
            </h3>

            <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
              {project.shortDescription}
            </p>

            <ul className="mt-5 space-y-1.5 text-[13px] text-[var(--ink-muted)]">
              {project.keyFeatures.slice(0, 3).map((feat) => (
                <li key={feat} className="flex items-start gap-2">
                  <span
                    className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-[var(--ink-muted)]"
                    aria-hidden="true"
                  />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>

            {mode === 'engineer' && MODULE_PATHS[project.slug] && (
              <div className="mt-4 flex flex-wrap items-center gap-1.5">
                <FolderCode className="h-3.5 w-3.5 text-[var(--accent)]" />
                {MODULE_PATHS[project.slug].map((p) => (
                  <span
                    key={p}
                    className="rounded-md border border-[var(--accent)]/25 bg-[var(--accent-soft)] px-2 py-0.5 font-mono text-[10.5px] text-[var(--accent)]"
                  >
                    {p}
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="mt-7 border-t border-[var(--line)] pt-5">
            <div className="flex flex-wrap gap-1.5">
              {project.techStack.slice(0, 5).map((tech) => (
                <span
                  key={tech}
                  className="rounded-md bg-[var(--surface-subtle)] px-2 py-0.5 font-mono text-[11px] text-[var(--ink-muted)]"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <Link
                to={`/projects/${project.slug}`}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent)] transition-opacity hover:opacity-80"
              >
                <span>View Details</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--ink-muted)] transition-colors hover:text-[var(--ink)]"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                <span>GitHub</span>
              </a>
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm font-medium text-[var(--ink-muted)] transition-colors hover:text-[var(--ink)]"
                >
                  <span>{project.liveLabel ?? 'Live Demo'}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      </SpotlightCard>
    </motion.article>
  )
}
