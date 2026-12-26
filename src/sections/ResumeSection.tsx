import { motion } from 'framer-motion'
import { Download, ExternalLink, FileText, Info } from 'lucide-react'
import { SectionHeading } from '../components/SectionHeading'
import { PROFILE } from '../data/profile'
import { PROJECTS } from '../data/projects'
import { EASE_PREMIUM, VIEWPORT_ONCE } from '../styles/motion'

export function ResumeSection() {
  return (
    <section id="resume" className="section-divider py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            index="06"
            eyebrow="Resume"
            title="Curriculum Vitae."
            description="A concise overview of my education, technical skills, and verified projects — wired to a PDF path ready to swap with your final resume."
          />

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={PROFILE.resumePdfPath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-full border border-[var(--line-strong)] bg-[var(--surface)] px-5 text-sm font-semibold text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <ExternalLink className="h-4 w-4" />
              <span>View Resume</span>
            </a>

            <a
              href={PROFILE.resumePdfPath}
              download={PROFILE.resumeFileName}
              className="inline-flex h-11 items-center gap-2 rounded-full bg-[var(--ink)] px-5 text-sm font-semibold text-[var(--bg)] transition-opacity hover:opacity-90"
            >
              <Download className="h-4 w-4" />
              <span>Download Resume</span>
            </a>
          </div>
        </div>

        {/* Clean Document Preview Sheet */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.5, ease: EASE_PREMIUM }}
          className="surface-card mt-10 overflow-hidden rounded-3xl"
        >
          {/* Preview header strip */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--line)] bg-[var(--surface-subtle)]/70 px-6 py-3">
            <div className="flex items-center gap-2 font-mono text-xs text-[var(--ink-secondary)]">
              <FileText className="h-3.5 w-3.5 text-[var(--accent)]" />
              <span>{PROFILE.resumeFileName}</span>
            </div>
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--ink-muted)]">
              <Info className="h-3.5 w-3.5" />
              Replace <code className="text-[var(--ink)]">/public/resume/{PROFILE.resumeFileName}</code> with your final PDF
            </span>
          </div>

          {/* Structured resume sheet */}
          <div className="p-6 sm:p-10">
            <div className="flex flex-col justify-between gap-4 border-b border-[var(--line)] pb-6 sm:flex-row sm:items-end">
              <div>
                <h3 className="text-2xl font-extrabold tracking-[-0.03em] text-[var(--ink)]">
                  {PROFILE.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-[var(--accent)]">
                  {PROFILE.identityLine}
                </p>
              </div>
              <div className="space-y-0.5 text-xs text-[var(--ink-muted)] sm:text-right">
                <p>
                  {PROFILE.location} (College: {PROFILE.collegeLocation})
                </p>
                <p className="font-mono">{PROFILE.phone}</p>
                <p className="font-mono">github.com/{PROFILE.profiles.github.username}</p>
                <p className="font-mono">
                  {PROFILE.contactEmail || '[Editable: add email in src/data/profile.ts]'}
                </p>
              </div>
            </div>

            <div className="mt-7 grid gap-8 md:grid-cols-12">
              <div className="space-y-6 md:col-span-5">
                <div>
                  <h4 className="font-mono text-[11px] font-semibold tracking-[0.14em] uppercase text-[var(--ink-muted)]">
                    Education
                  </h4>
                  <p className="mt-2 text-sm font-semibold text-[var(--ink)]">
                    {PROFILE.education.degree}
                  </p>
                  <p className="text-sm text-[var(--ink-secondary)]">
                    {PROFILE.education.institution}
                  </p>
                  <p className="mt-0.5 font-mono text-xs text-[var(--ink-muted)]">
                    {PROFILE.education.period} · Expected Graduation {PROFILE.education.graduationYear}
                  </p>
                </div>

                <div>
                  <h4 className="font-mono text-[11px] font-semibold tracking-[0.14em] uppercase text-[var(--ink-muted)]">
                    Technical Skills
                  </h4>
                  <ul className="mt-2 space-y-1.5 text-sm text-[var(--ink-secondary)]">
                    <li>
                      <strong className="font-semibold text-[var(--ink)]">Languages:</strong> C++, C,
                      Python, JavaScript
                    </li>
                    <li>
                      <strong className="font-semibold text-[var(--ink)]">Web:</strong> HTML, CSS,
                      FastAPI, Jinja2
                    </li>
                    <li>
                      <strong className="font-semibold text-[var(--ink)]">Core CS:</strong> DSA, OOP,
                      STL, Linked Lists, DBMS
                    </li>
                    <li>
                      <strong className="font-semibold text-[var(--ink)]">Tools:</strong> Git,
                      GitHub, SQLite, SQLAlchemy, Pytest, scikit-learn
                    </li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-mono text-[11px] font-semibold tracking-[0.14em] uppercase text-[var(--ink-muted)]">
                    Problem Solving
                  </h4>
                  <p className="mt-2 text-sm text-[var(--ink-secondary)]">
                    LeetCode ({PROFILE.profiles.leetcode.username}):{' '}
                    <strong className="font-semibold text-[var(--ink)]">100+ problems solved</strong>{' '}
                    ({PROFILE.leetcodeSnapshot.easy} Easy / {PROFILE.leetcodeSnapshot.medium} Medium /{' '}
                    {PROFILE.leetcodeSnapshot.hard} Hard) · {PROFILE.leetcodeSnapshot.badges[0]}.
                  </p>
                </div>
              </div>

              <div className="md:col-span-7">
                <h4 className="font-mono text-[11px] font-semibold tracking-[0.14em] uppercase text-[var(--ink-muted)]">
                  Selected Projects
                </h4>
                <div className="mt-3 space-y-4">
                  {PROJECTS.map((project) => (
                    <div
                      key={project.slug}
                      className="rounded-xl border border-[var(--line)] bg-[var(--surface-subtle)]/45 p-4"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h5 className="text-sm font-bold text-[var(--ink)]">{project.title}</h5>
                        <span className="font-mono text-[10.5px] text-[var(--accent)]">
                          {project.status}
                        </span>
                      </div>
                      <p className="mt-1 font-mono text-[11px] text-[var(--ink-muted)]">
                        {project.techStack.join(' · ')}
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-[var(--ink-secondary)]">
                        {project.shortDescription}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
