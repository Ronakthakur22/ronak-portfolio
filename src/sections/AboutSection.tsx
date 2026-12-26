import { ChapterHeader } from '../components/ChapterHeader'
import { PerspectiveCanvas } from '../components/PerspectiveCanvas'
import { PROFILE } from '../data/profile'
import type { ThemeMode } from '../hooks/useTheme'

interface AboutSectionProps {
  theme: ThemeMode
}

export function AboutSection({ theme }: AboutSectionProps) {
  return (
    <section id="about" className="bg-[var(--bg)] pb-24 sm:pb-28">
      <div className="container-noir">
        <ChapterHeader index="01" label="ABOUT" rightMeta="BACKGROUND & DIRECTION" />

        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <h2 className="serif-title text-[clamp(2.8rem,5vw,4.6rem)] text-[var(--ink)]">
              Software first.
              <br />
              <em className="font-normal italic text-[var(--accent)]">Security in focus.</em>
            </h2>

            <div className="mt-6 max-w-xl space-y-4 text-[0.98rem] leading-[1.78] text-[var(--ink-secondary)]">
              <p>
                I&apos;m a BTech Computer Science Engineering student at{' '}
                <strong className="font-semibold text-[var(--ink)]">
                  Jaypee Institute of Information Technology (JIIT), Noida
                </strong>{' '}
                (Class of {PROFILE.education.graduationYear}), based in {PROFILE.location}.
              </p>
              <p>
                I focus on strong computer science fundamentals — C++, C, Python, data structures,
                and object-oriented design — and apply them to real projects spanning network
                intrusion detection, full-stack web apps, and AI application security.
              </p>
            </div>

            <dl className="mt-9 grid gap-6 border-t border-[var(--line)] pt-6 sm:grid-cols-3">
              <div>
                <dt className="mono-label text-[var(--muted)]">Education</dt>
                <dd className="mt-1 text-sm font-medium text-[var(--ink)]">
                  BTech CSE · JIIT Noida
                </dd>
              </div>
              <div>
                <dt className="mono-label text-[var(--muted)]">Graduation</dt>
                <dd className="mt-1 text-sm font-medium text-[var(--ink)]">
                  {PROFILE.education.graduationYear} ({PROFILE.education.period})
                </dd>
              </div>
              <div>
                <dt className="mono-label text-[var(--muted)]">Target Roles</dt>
                <dd className="mt-1 text-sm font-medium text-[var(--ink)]">
                  SWE · Security Intern
                </dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-5">
            <div className="surface-card overflow-hidden rounded-2xl p-4">
              <PerspectiveCanvas theme={theme} />
              <div className="mt-2 flex items-center justify-between border-t border-[var(--line)] pt-3">
                <span className="mono-label text-[var(--accent)]">AI SECURITY</span>
                <span className="mono-label text-[var(--muted)]">SOFTWARE · SYSTEMS</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
