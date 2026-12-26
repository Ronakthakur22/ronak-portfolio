import { motion } from 'framer-motion'
import { ArrowUpRight, FolderGit2, LayoutGrid, RefreshCw, Table2 } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ProjectCard } from '../components/ProjectCard'
import { SectionHeading } from '../components/SectionHeading'
import { PROFILE } from '../data/profile'
import { PROJECT_FILTERS, PROJECTS, type ProjectCategory } from '../data/projects'
import { useGitHubRepos } from '../hooks/useGitHubRepos'
import type { PortfolioMode } from '../hooks/usePortfolioMode'
import { EASE_PREMIUM, VIEWPORT_ONCE } from '../styles/motion'

interface ProjectsSectionProps {
  mode?: PortfolioMode
}

export function ProjectsSection({ mode = 'recruiter' }: ProjectsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<'All' | ProjectCategory>('All')
  const [viewMode, setViewMode] = useState<'cards' | 'compare'>('cards')
  const { repos, source, loading } = useGitHubRepos()

  const filteredProjects =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.categories.includes(activeFilter))

  const getCount = (filter: 'All' | ProjectCategory) =>
    filter === 'All'
      ? PROJECTS.length
      : PROJECTS.filter((p) => p.categories.includes(filter)).length

  return (
    <section id="projects" className="section-divider py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 xl:flex-row xl:items-end">
          <SectionHeading
            index="03"
            eyebrow="Featured Projects"
            title="Things I've Built."
            description="Sourced directly from my public GitHub repositories — including verified test outcomes, interactive flow replay, architecture, and honest known limitations."
          />

          <div className="flex flex-wrap items-center gap-2.5">
            {/* Domain Filter Bar with Counts */}
            <div
              role="tablist"
              aria-label="Filter projects by domain"
              className="flex w-fit max-w-full shrink-0 flex-wrap gap-1 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-1 sm:flex-nowrap sm:rounded-full"
            >
              {PROJECT_FILTERS.map((filter) => {
                const isActive = activeFilter === filter
                return (
                  <button
                    key={filter}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(filter)}
                    className={`relative inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors sm:rounded-full sm:px-3 ${
                      isActive
                        ? 'text-[var(--bg)]'
                        : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="projectFilterPill"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        className="absolute inset-0 -z-0 rounded-xl bg-[var(--ink)] sm:rounded-full"
                      />
                    )}
                    <span className="relative z-10">{filter}</span>
                    <span
                      className={`relative z-10 font-mono text-[10px] ${
                        isActive ? 'opacity-75' : 'text-[var(--ink-muted)]'
                      }`}
                    >
                      {getCount(filter)}
                    </span>
                  </button>
                )
              })}
            </div>

            {/* Cards vs Side-by-Side Comparison Matrix Toggle */}
            <div
              aria-label="Project view mode"
              className="flex shrink-0 items-center gap-1 rounded-full border border-[var(--line)] bg-[var(--surface)] p-1"
            >
              <button
                type="button"
                onClick={() => setViewMode('cards')}
                aria-label="Card view"
                title="Card view"
                className={`inline-flex h-7 w-8 items-center justify-center rounded-full transition-colors ${
                  viewMode === 'cards'
                    ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode('compare')}
                aria-label="Compare table view"
                title="Compare projects side by side"
                className={`inline-flex h-7 w-8 items-center justify-center rounded-full transition-colors ${
                  viewMode === 'compare'
                    ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                <Table2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Project Cards OR Comparison Matrix */}
        {viewMode === 'cards' ? (
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {filteredProjects.map((project, idx) => (
              <ProjectCard key={project.slug} project={project} index={idx} mode={mode} />
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="surface-card mt-12 overflow-x-auto rounded-3xl"
          >
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead className="border-b border-[var(--line)] bg-[var(--surface-subtle)]/75 font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--ink-muted)]">
                <tr>
                  <th className="px-6 py-4">Project</th>
                  <th className="px-4 py-4">Primary Stack</th>
                  <th className="px-4 py-4">Verified Proof</th>
                  <th className="px-4 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Links</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--line)]">
                {filteredProjects.map((project) => (
                  <tr
                    key={project.slug}
                    className="transition-colors hover:bg-[var(--surface-subtle)]/50"
                  >
                    <td className="px-6 py-5">
                      <Link
                        to={`/projects/${project.slug}`}
                        className="font-bold text-[var(--ink)] hover:text-[var(--accent)]"
                      >
                        {project.shortTitle}
                      </Link>
                      <p className="mt-0.5 text-xs text-[var(--ink-muted)]">
                        {project.categoryLabel}
                      </p>
                    </td>
                    <td className="px-4 py-5 font-mono text-xs text-[var(--ink-secondary)]">
                      {project.techStack.slice(0, 4).join(', ')}
                    </td>
                    <td className="px-4 py-5 font-mono text-xs text-[var(--ink-secondary)]">
                      {project.metrics ? `${project.metrics[0].value} (${project.metrics[0].label})` : 'Deployed on Vercel'}
                    </td>
                    <td className="px-4 py-5 whitespace-nowrap">
                      <span className="inline-block rounded-full border border-[var(--line)] bg-[var(--surface-subtle)] px-2.5 py-0.5 font-mono text-[10.5px] whitespace-nowrap text-[var(--ink-muted)]">
                        {project.status}
                      </span>
                    </td>
                    <td className="px-6 py-5 text-right whitespace-nowrap">
                      <Link
                        to={`/projects/${project.slug}`}
                        className="mr-3 text-xs font-semibold text-[var(--accent)] hover:underline"
                      >
                        Details
                      </Link>
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-medium text-[var(--ink-muted)] hover:text-[var(--ink)]"
                      >
                        GitHub ↗
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        )}

        {/* Public GitHub repository strip */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.5, ease: EASE_PREMIUM }}
          className="surface-card mt-12 rounded-3xl p-6 sm:p-7"
        >
          <div className="flex flex-col justify-between gap-3 border-b border-[var(--line)] pb-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2.5">
              <FolderGit2 className="h-4 w-4 text-[var(--accent)]" />
              <h3 className="text-sm font-semibold text-[var(--ink)]">
                Public GitHub Repositories
              </h3>
              <span className="rounded-full border border-[var(--line)] bg-[var(--surface-subtle)] px-2 py-0.5 font-mono text-[10px] text-[var(--ink-muted)]">
                {loading
                  ? 'Checking API…'
                  : source === 'live'
                    ? 'Live GitHub API'
                    : 'Verified Snapshot'}
              </span>
            </div>
            <a
              href={PROFILE.profiles.github.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-mono text-xs text-[var(--accent)] transition-opacity hover:opacity-80"
            >
              <span>github.com/{PROFILE.profiles.github.username}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {repos.slice(0, 6).map((repo) => (
              <a
                key={repo.name}
                href={repo.htmlUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between rounded-xl border border-[var(--line)] bg-[var(--surface-subtle)]/55 p-4 transition-colors hover:border-[var(--accent)]/50 hover:bg-[var(--surface)]"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <span className="truncate font-mono text-xs font-semibold text-[var(--ink)] group-hover:text-[var(--accent)]">
                      {repo.name}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[var(--ink-muted)] group-hover:text-[var(--accent)]" />
                  </div>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[var(--ink-muted)]">
                    {repo.description}
                  </p>
                </div>
                <div className="mt-3 flex items-center justify-between font-mono text-[10.5px] text-[var(--ink-muted)]">
                  <span>{repo.language}</span>
                  {source === 'live' ? (
                    <span>
                      ★ {repo.stars} · ⑂ {repo.forks}
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1">
                      <RefreshCw className="h-2.5 w-2.5 opacity-60" />
                      synced repo
                    </span>
                  )}
                </div>
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
