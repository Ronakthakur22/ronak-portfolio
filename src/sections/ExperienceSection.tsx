import { ChapterHeader } from '../components/ChapterHeader'
import { PROFILE } from '../data/profile'

const JOURNEY = [
  {
    period: PROFILE.education.period,
    tag: 'Current',
    title: PROFILE.education.degree,
    org: PROFILE.education.institution,
    summary: `Coursework in C, C++, Python, data structures, algorithms, and object-oriented programming. Expected graduation: ${PROFILE.education.graduationYear}.`,
    current: true,
  },
  {
    period: 'Hands-on Builds',
    tag: 'Open Source',
    title: 'Software & Security Projects',
    org: 'GitHub (@Ronakthakur22)',
    summary:
      'Built AI-NIDS (C++17 + Python ML), HostelHub AI Secure (FastAPI + DBMS + AI security pipeline), and Smart Banking System (C++ & deployed web demo) with documented test results.',
    current: false,
  },
  {
    period: 'Next Step',
    tag: 'Open',
    title: 'Software Engineering & AI Security Internships',
    org: 'Seeking opportunities',
    summary:
      'Looking to join an engineering or security team where I can contribute clean code, learn production workflows, and solve practical problems.',
    current: false,
  },
]

export function ExperienceSection() {
  return (
    <section id="education" className="bg-[var(--bg)] pb-24 sm:pb-28">
      <div className="container-noir">
        <ChapterHeader
          index="04"
          label="EDUCATION & JOURNEY"
          rightMeta="ACADEMIC & ENGINEERING PATH"
        />

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <h2 className="serif-title text-[clamp(2.8rem,4.8vw,4.2rem)] text-[var(--ink)]">
              Building
              <br />
              <em className="font-normal italic">step by step.</em>
            </h2>
          </div>

          <div className="relative lg:col-span-8">
            <span
              aria-hidden="true"
              className="absolute top-3 bottom-3 left-[5px] w-px bg-[var(--line)]"
            />
            <div className="space-y-10">
              {JOURNEY.map((item) => (
                <article key={item.title} className="relative pl-9">
                  <span
                    aria-hidden="true"
                    className={`absolute top-2 left-0 h-[11px] w-[11px] rounded-full border ${
                      item.current
                        ? 'border-[var(--accent)] bg-[var(--accent)]'
                        : 'border-[var(--ink)] bg-[var(--bg)]'
                    }`}
                  />
                  <div className="flex flex-wrap items-center gap-3">
                    <span
                      className={`mono-label ${
                        item.current ? 'text-[var(--accent)]' : 'text-[var(--muted)]'
                      }`}
                    >
                      {item.period}
                    </span>
                    <span className="mono-label text-[var(--muted)]">/ {item.tag}</span>
                  </div>
                  <h3 className="serif-title mt-2 text-2xl text-[var(--ink)] sm:text-[2rem]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[var(--ink-secondary)]">{item.org}</p>
                  <p className="mt-2 max-w-xl text-sm leading-relaxed text-[var(--muted)]">
                    {item.summary}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
