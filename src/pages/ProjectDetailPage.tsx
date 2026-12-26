import { motion } from 'framer-motion'
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Info,
  Shield,
} from 'lucide-react'
import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArchitectureDiagram } from '../components/ArchitectureDiagram'
import { GitHubIcon } from '../components/BrandIcons'
import { PROJECTS } from '../data/projects'
import { EASE_PREMIUM } from '../styles/motion'
import { NotFoundPage } from './NotFoundPage'

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const index = PROJECTS.findIndex((p) => p.slug === slug)
  const project = index >= 0 ? PROJECTS[index] : null

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
    if (project) {
      document.title = `${project.shortTitle} — Ronak Thakur`
    }
  }, [project])

  if (!project) {
    return <NotFoundPage />
  }

  const prevProject = PROJECTS[(index - 1 + PROJECTS.length) % PROJECTS.length]
  const nextProject = PROJECTS[(index + 1) % PROJECTS.length]

  return (
    <main id="main-content" className="pt-24 pb-24 sm:pt-28">
      <article className="mx-auto max-w-5xl px-5 sm:px-6 lg:px-8">
        {/* Back link */}
        <Link
          to="/#projects"
          className="inline-flex items-center gap-2 text-sm font-medium text-[var(--ink-muted)] transition-colors hover:text-[var(--ink)]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Projects</span>
        </Link>

        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE_PREMIUM }}
          className="mt-8 border-b border-[var(--line)] pb-10"
        >
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-soft)] px-3 py-1 font-mono text-[11px] font-medium text-[var(--accent)]">
              <Shield className="h-3 w-3" />
              {project.categoryLabel}
            </span>
            <span className="rounded-full border border-[var(--line)] bg-[var(--surface)] px-3 py-1 font-mono text-[11px] text-[var(--ink-muted)]">
              {project.status}
            </span>
          </div>

          <h1 className="mt-5 text-3xl font-extrabold tracking-[-0.035em] text-[var(--ink)] sm:text-5xl">
            {project.title}
          </h1>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-[var(--ink-secondary)]">
            {project.subtitle}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-[var(--ink)] px-5 text-sm font-semibold text-[var(--bg)] transition-opacity hover:opacity-90"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>View Repository</span>
            </a>

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-full border border-[var(--line-strong)] bg-[var(--surface)] px-5 text-sm font-semibold text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <span>{project.liveLabel ?? 'Live Demo'}</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
          </div>

          <div className="mt-7 flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-[var(--line)] bg-[var(--surface-subtle)] px-2.5 py-1 font-mono text-xs text-[var(--ink-secondary)]"
              >
                {tech}
              </span>
            ))}
          </div>
        </motion.header>

        {/* Verified Metrics Row */}
        {project.metrics && (
          <section aria-label="Verified repository metrics" className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {project.metrics.map((metric) => (
              <div key={metric.label} className="surface-card rounded-2xl p-5">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                  {metric.label}
                </p>
                <p className="mt-2 text-2xl font-extrabold tracking-[-0.03em] tabular-nums text-[var(--ink)]">
                  {metric.value}
                </p>
                <p className="mt-1 text-xs text-[var(--ink-muted)]">{metric.note}</p>
              </div>
            ))}
          </section>
        )}

        {/* Screenshot (only real repository asset) */}
        {project.screenshot && (
          <section className="mt-12">
            <h2 className="text-xl font-bold tracking-[-0.02em] text-[var(--ink)]">
              Interface Snapshot
            </h2>
            <div className="mt-4 overflow-hidden rounded-3xl border border-[var(--line)] bg-[#0b1220] p-2 shadow-[var(--shadow-md)]">
              <img
                src={project.screenshot.src}
                alt={project.screenshot.alt}
                className="w-full rounded-2xl object-cover"
              />
            </div>
            <p className="mt-3 font-mono text-xs leading-relaxed text-[var(--ink-muted)]">
              {project.screenshot.caption}
            </p>
          </section>
        )}

        {/* Overview & Problem Statement */}
        <section className="mt-14 grid gap-10 md:grid-cols-2">
          <div>
            <h2 className="text-xl font-bold tracking-[-0.02em] text-[var(--ink)]">Overview</h2>
            <p className="mt-3 text-[0.98rem] leading-[1.75] text-[var(--ink-secondary)]">
              {project.overview}
            </p>
          </div>
          <div>
            <h2 className="text-xl font-bold tracking-[-0.02em] text-[var(--ink)]">
              Problem Statement
            </h2>
            <p className="mt-3 text-[0.98rem] leading-[1.75] text-[var(--ink-secondary)]">
              {project.problemStatement}
            </p>
          </div>
        </section>

        {/* Architecture */}
        <section className="mt-14">
          <h2 className="text-xl font-bold tracking-[-0.02em] text-[var(--ink)]">Architecture</h2>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[var(--ink-muted)]">
            {project.architectureNote}
          </p>
          <div className="mt-6">
            <ArchitectureDiagram stages={project.architectureStages} />
          </div>
        </section>

        {/* Key Features */}
        <section className="mt-14">
          <h2 className="text-xl font-bold tracking-[-0.02em] text-[var(--ink)]">
            Verified Features
          </h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {project.keyFeatures.map((feature) => (
              <li
                key={feature}
                className="surface-card flex items-start gap-3 rounded-2xl p-4 text-sm leading-relaxed text-[var(--ink-secondary)]"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Implementation Details */}
        <section className="mt-14">
          <h2 className="text-xl font-bold tracking-[-0.02em] text-[var(--ink)]">
            Key Implementation Details
          </h2>
          <div className="mt-5 space-y-4">
            {project.implementationDetails.map((detail) => (
              <div key={detail.heading} className="surface-card rounded-2xl p-6">
                <h3 className="text-base font-bold text-[var(--ink)]">{detail.heading}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {detail.body}
                </p>
              </div>
            ))}
          </div>

          {project.codeSnippet && (
            <div className="mt-6 overflow-hidden rounded-2xl border border-[var(--terminal-border)] bg-[var(--terminal-bg)]">
              <div className="border-b border-[var(--terminal-border)] bg-[var(--terminal-bar)] px-4 py-2.5 font-mono text-xs text-slate-400">
                {project.codeSnippet.title}
              </div>
              <pre className="overflow-x-auto p-5 font-mono text-[12.5px] leading-relaxed text-slate-200">
                <code>{project.codeSnippet.code}</code>
              </pre>
            </div>
          )}
        </section>

        {/* Known Limitations */}
        <section className="mt-14 rounded-3xl border border-amber-500/25 bg-[var(--warning-soft)]/50 p-6 sm:p-8">
          <div className="flex items-center gap-2.5">
            <AlertTriangle className="h-5 w-5 text-[var(--warning)]" />
            <h2 className="text-xl font-bold tracking-[-0.02em] text-[var(--ink)]">
              Known Limitations
            </h2>
          </div>
          <p className="mt-2 text-sm text-[var(--ink-secondary)]">
            Documented directly from the repository README and testing reports so evaluators have an
            accurate picture of scope.
          </p>
          <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
            {project.limitations.map((limitation) => (
              <li key={limitation} className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--warning)]" />
                <span>{limitation}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Optional Honest Disclosure */}
        {project.honestDisclosure && (
          <div className="mt-6 flex items-start gap-3 rounded-2xl border border-[var(--line)] bg-[var(--surface-subtle)]/70 p-4 text-xs leading-relaxed text-[var(--ink-muted)]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
            <p>{project.honestDisclosure}</p>
          </div>
        )}

        {/* Prev / Next Navigation */}
        <nav
          aria-label="Adjacent projects"
          className="mt-14 grid gap-4 border-t border-[var(--line)] pt-8 sm:grid-cols-2"
        >
          <Link
            to={`/projects/${prevProject.slug}`}
            className="surface-card surface-card-interactive group flex items-center gap-3 rounded-2xl p-5"
          >
            <ArrowLeft className="h-4 w-4 shrink-0 text-[var(--ink-muted)] transition-transform group-hover:-translate-x-1 group-hover:text-[var(--accent)]" />
            <div className="min-w-0">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                Previous Project
              </p>
              <p className="mt-0.5 truncate text-sm font-bold text-[var(--ink)]">
                {prevProject.shortTitle}
              </p>
            </div>
          </Link>

          <Link
            to={`/projects/${nextProject.slug}`}
            className="surface-card surface-card-interactive group flex items-center justify-end gap-3 rounded-2xl p-5 text-right"
          >
            <div className="min-w-0">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                Next Project
              </p>
              <p className="mt-0.5 truncate text-sm font-bold text-[var(--ink)]">
                {nextProject.shortTitle}
              </p>
            </div>
            <ArrowRight className="h-4 w-4 shrink-0 text-[var(--ink-muted)] transition-transform group-hover:translate-x-1 group-hover:text-[var(--accent)]" />
          </Link>
        </nav>
      </article>
    </main>
  )
}
