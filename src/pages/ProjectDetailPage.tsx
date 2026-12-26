import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Info,
} from 'lucide-react'
import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArchitectureDiagram } from '../components/ArchitectureDiagram'
import { PROJECTS } from '../data/projects'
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
    <main id="main-content" className="bg-[var(--bg)] pt-28 pb-24">
      <article className="container-noir max-w-4xl">
        <Link
          to="/#projects"
          className="inline-flex items-center gap-2 text-xs font-medium text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to selected work</span>
        </Link>

        <header className="mt-8 border-b border-[var(--line)] pb-10">
          <div className="flex flex-wrap items-center gap-3">
            <span className="mono-label text-[var(--accent)]">
              {project.order} · {project.categoryLabel}
            </span>
            <span className="mono-label text-[var(--muted)]">/ {project.status}</span>
          </div>

          <h1 className="serif-title mt-4 text-[clamp(2.6rem,5.5vw,4.8rem)] text-[var(--ink)]">
            {project.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--ink-secondary)]">
            {project.subtitle}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-5">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="pill-cta h-10 px-5 text-xs font-medium"
            >
              <span>View repository</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link text-xs font-medium"
              >
                <span>{project.liveLabel ?? 'Live demo'}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>

          <p className="mono-label mt-7 text-[var(--muted)]">{project.techStack.join(' · ')}</p>
        </header>

        {project.metrics && (
          <section className="grid divide-y divide-[var(--line)] border-b border-[var(--line)] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            {project.metrics.map((metric, idx) => (
              <div
                key={metric.label}
                className={`py-6 ${idx === 0 ? 'lg:pr-5' : idx === 3 ? 'lg:pl-5' : 'lg:px-5'}`}
              >
                <p className="mono-label text-[var(--muted)]">{metric.label}</p>
                <p className="font-display mt-2 text-3xl text-[var(--ink)]">{metric.value}</p>
                <p className="mt-1 text-xs text-[var(--muted)]">{metric.note}</p>
              </div>
            ))}
          </section>
        )}

        {project.screenshot && (
          <section className="mt-12">
            <h2 className="serif-title text-3xl text-[var(--ink)]">Interface Snapshot</h2>
            <div className="mt-4 overflow-hidden rounded-2xl border border-[var(--line)] bg-[#0b1220] p-2">
              <img
                src={project.screenshot.src}
                alt={project.screenshot.alt}
                className="w-full rounded-xl object-cover"
              />
            </div>
            <p className="mono-label mt-3 text-[var(--muted)]">{project.screenshot.caption}</p>
          </section>
        )}

        <section className="mt-14 grid gap-10 md:grid-cols-2">
          <div>
            <h2 className="serif-title text-3xl text-[var(--ink)]">Overview</h2>
            <p className="mt-3 text-sm leading-[1.78] text-[var(--ink-secondary)]">
              {project.overview}
            </p>
          </div>
          <div>
            <h2 className="serif-title text-3xl text-[var(--ink)]">Problem Statement</h2>
            <p className="mt-3 text-sm leading-[1.78] text-[var(--ink-secondary)]">
              {project.problemStatement}
            </p>
          </div>
        </section>

        <section className="mt-14">
          <h2 className="serif-title text-3xl text-[var(--ink)]">Architecture</h2>
          <p className="mt-2 max-w-2xl text-sm text-[var(--muted)]">{project.architectureNote}</p>
          <div className="mt-6">
            <ArchitectureDiagram stages={project.architectureStages} />
          </div>
        </section>

        <section className="mt-14">
          <h2 className="serif-title text-3xl text-[var(--ink)]">Key Features</h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {project.keyFeatures.map((feature) => (
              <li
                key={feature}
                className="surface-card flex items-start gap-3 rounded-xl p-4 text-sm leading-relaxed text-[var(--ink-secondary)]"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-14">
          <h2 className="serif-title text-3xl text-[var(--ink)]">Implementation Notes</h2>
          <div className="mt-5 space-y-4">
            {project.implementationDetails.map((detail) => (
              <div key={detail.heading} className="surface-card rounded-xl p-6">
                <h3 className="text-base font-semibold text-[var(--ink)]">{detail.heading}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {detail.body}
                </p>
              </div>
            ))}
          </div>

          {project.codeSnippet && (
            <div className="mt-6 overflow-hidden rounded-xl border border-[var(--line)] bg-[#0c0c0c]">
              <div className="border-b border-white/10 px-4 py-2.5 font-mono text-xs text-slate-400">
                {project.codeSnippet.title}
              </div>
              <pre className="overflow-x-auto p-5 font-mono text-xs leading-relaxed text-slate-200">
                <code>{project.codeSnippet.code}</code>
              </pre>
            </div>
          )}
        </section>

        <section className="mt-14 rounded-2xl border border-[var(--accent)]/25 bg-[var(--warning-soft)] p-6 sm:p-8">
          <div className="flex items-center gap-2.5">
            <AlertTriangle className="h-5 w-5 text-[var(--warning)]" />
            <h2 className="serif-title text-3xl text-[var(--ink)]">Known Limitations</h2>
          </div>
          <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
            {project.limitations.map((lim) => (
              <li key={lim} className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--warning)]" />
                <span>{lim}</span>
              </li>
            ))}
          </ul>
        </section>

        {project.honestDisclosure && (
          <div className="mt-5 flex items-start gap-3 rounded-xl border border-[var(--line)] bg-[var(--surface-subtle)] p-4 text-xs leading-relaxed text-[var(--muted)]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
            <p>{project.honestDisclosure}</p>
          </div>
        )}

        <nav className="mt-14 grid gap-4 border-t border-[var(--line)] pt-8 sm:grid-cols-2">
          <Link
            to={`/projects/${prevProject.slug}`}
            className="surface-card surface-card-interactive group flex items-center gap-3 rounded-xl p-5"
          >
            <ArrowLeft className="h-4 w-4 text-[var(--muted)] transition-transform group-hover:-translate-x-1 group-hover:text-[var(--accent)]" />
            <div className="min-w-0">
              <p className="mono-label text-[var(--muted)]">Previous</p>
              <p className="font-display mt-0.5 truncate text-2xl text-[var(--ink)]">
                {prevProject.shortTitle}
              </p>
            </div>
          </Link>

          <Link
            to={`/projects/${nextProject.slug}`}
            className="surface-card surface-card-interactive group flex items-center justify-end gap-3 rounded-xl p-5 text-right"
          >
            <div className="min-w-0">
              <p className="mono-label text-[var(--muted)]">Next</p>
              <p className="font-display mt-0.5 truncate text-2xl text-[var(--ink)]">
                {nextProject.shortTitle}
              </p>
            </div>
            <ArrowRight className="h-4 w-4 text-[var(--muted)] transition-transform group-hover:translate-x-1 group-hover:text-[var(--accent)]" />
          </Link>
        </nav>
      </article>
    </main>
  )
}
