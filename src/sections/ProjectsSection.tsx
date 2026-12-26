import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ChapterHeader } from '../components/ChapterHeader'
import { PROJECTS } from '../data/projects'

export function ProjectsSection() {
  const flagship = PROJECTS.find((p) => p.featured) ?? PROJECTS[0]
  const rest = PROJECTS.filter((p) => p.slug !== flagship.slug)

  return (
    <section id="projects" className="bg-[var(--bg)] pb-24 sm:pb-28">
      <div className="container-noir">
        <ChapterHeader
          index="02"
          label="SELECTED WORK"
          rightMeta="PUBLIC GITHUB REPOSITORIES"
        />

        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <h2 className="serif-title text-[clamp(2.8rem,5vw,4.8rem)] text-[var(--ink)]">
            Selected <em className="font-normal italic">projects.</em>
          </h2>
          <p className="max-w-sm text-sm leading-relaxed text-[var(--muted)]">
            Built with clean architecture, verified tests, and openly documented limitations.
          </p>
        </div>

        {/* Flagship Browser-Mockup Card */}
        <article className="surface-featured mt-12 grid items-center gap-8 rounded-2xl p-5 sm:p-8 lg:grid-cols-12 lg:gap-10">
          {flagship.screenshot && (
            <div className="lg:col-span-7">
              <Link
                to={`/projects/${flagship.slug}`}
                className="block overflow-hidden rounded-xl border border-[var(--line)] bg-[#0b1220]"
              >
                <div className="flex items-center gap-2 border-b border-white/10 bg-[#101622] px-4 py-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/12" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/12" />
                  <span className="ml-2 font-mono text-[10.5px] text-slate-400">
                    github.com/Ronakthakur22/ai-nids
                  </span>
                </div>
                <img
                  src={flagship.screenshot.src}
                  alt={flagship.screenshot.alt}
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 hover:scale-[1.015]"
                />
              </Link>
              <p className="mono-label mt-2.5 text-[var(--muted)]">
                Simulated demo snapshot from repository (docs/img/dashboard.png)
              </p>
            </div>
          )}

          <div className="lg:col-span-5">
            <p className="mono-label text-[var(--accent)]">
              {flagship.order} · {flagship.categoryLabel}
            </p>
            <h3 className="serif-title mt-3 text-3xl text-[var(--ink)] sm:text-[2.6rem]">
              <Link
                to={`/projects/${flagship.slug}`}
                className="transition-colors hover:text-[var(--accent)]"
              >
                {flagship.title}
              </Link>
            </h3>
            <p className="mt-4 text-sm leading-[1.75] text-[var(--ink-secondary)]">
              {flagship.shortDescription}
            </p>
            <p className="mono-label mt-5 text-[var(--muted)]">
              {flagship.techStack.slice(0, 5).join(' · ')}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-6">
              <Link to={`/projects/${flagship.slug}`} className="editorial-link text-sm font-medium">
                <span>Case study</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
              <a
                href={flagship.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mono-label text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
              >
                GitHub ↗
              </a>
            </div>
          </div>
        </article>

        {/* Secondary Projects Grid */}
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {rest.map((project) => (
            <article
              key={project.slug}
              className="surface-card surface-card-interactive flex flex-col justify-between rounded-2xl p-6 sm:p-8"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="mono-label text-[var(--accent)]">
                    {project.order} · {project.categoryLabel}
                  </span>
                  <span className="mono-label text-[var(--muted)]">{project.status}</span>
                </div>

                <h3 className="serif-title mt-4 text-3xl text-[var(--ink)] sm:text-[2.25rem]">
                  <Link
                    to={`/projects/${project.slug}`}
                    className="transition-colors hover:text-[var(--accent)]"
                  >
                    {project.title}
                  </Link>
                </h3>

                <p className="mt-3 text-sm leading-[1.75] text-[var(--ink-secondary)]">
                  {project.shortDescription}
                </p>

                <p className="mono-label mt-5 text-[var(--muted)]">
                  {project.techStack.slice(0, 5).join(' · ')}
                </p>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-6 border-t border-[var(--line)] pt-5">
                <Link
                  to={`/projects/${project.slug}`}
                  className="editorial-link text-sm font-medium"
                >
                  <span>Case study</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mono-label text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
                >
                  GitHub ↗
                </a>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mono-label text-[var(--accent)] hover:underline"
                  >
                    Live demo ↗
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
