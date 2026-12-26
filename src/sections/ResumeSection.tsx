import { ArrowUpRight, Download, UserPlus } from 'lucide-react'
import { ChapterHeader } from '../components/ChapterHeader'
import { PROFILE } from '../data/profile'
import { PROJECTS } from '../data/projects'
import { useToast } from '../hooks/useToast'
import { downloadVCard } from '../utils/vcard'

export function ResumeSection() {
  const { showToast } = useToast()

  return (
    <section id="resume" className="bg-[var(--bg)] pb-24 sm:pb-32">
      <div className="container-noir">
        <ChapterHeader
          index="CV"
          label="CURRICULUM VITAE"
          rightMeta="READY TO DOWNLOAD"
        />

        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <h2 className="serif-title text-[clamp(2.8rem,5vw,4.5rem)] text-[var(--ink)]">
            The paper trail.
            <br />
            <em className="font-normal italic">Concise &amp; verified.</em>
          </h2>
          <div className="flex flex-wrap gap-3">
            <a
              href={PROFILE.resumePdfPath}
              target="_blank"
              rel="noopener noreferrer"
              className="pill-cta h-10 px-5 text-xs font-medium"
            >
              <span>View PDF</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={PROFILE.resumePdfPath}
              download={PROFILE.resumeFileName}
              className="inline-flex h-10 items-center gap-2 rounded-full bg-[var(--ink)] px-5 text-xs font-semibold text-[#030303] transition-opacity hover:opacity-90"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download Resume</span>
            </a>
            <button
              type="button"
              onClick={() => {
                downloadVCard()
                showToast('Saved Ronak_Thakur.vcf contact card')
              }}
              className="inline-flex h-10 items-center gap-2 rounded-full border border-[var(--line)] px-4 text-xs font-medium text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <UserPlus className="h-3.5 w-3.5" />
              <span>vCard</span>
            </button>
          </div>
        </div>

        {/* Minimalist Dark Editorial Sheet */}
        <div className="mt-10 rounded-2xl border border-[var(--line)] bg-[#080808] p-6 sm:p-10">
          <div className="flex flex-col justify-between gap-4 border-b border-[var(--line)] pb-6 sm:flex-row sm:items-end">
            <div>
              <h3 className="font-display text-4xl text-[var(--ink)]">{PROFILE.name}</h3>
              <p className="mt-1 text-sm text-[var(--accent)]">{PROFILE.identityLine}</p>
            </div>
            <div className="space-y-1 font-mono text-xs text-[var(--muted)] sm:text-right">
              <p>
                {PROFILE.location} (College: {PROFILE.collegeLocation})
              </p>
              <p>{PROFILE.phone}</p>
              <p>{PROFILE.contactEmail}</p>
            </div>
          </div>

          <div className="mt-8 grid gap-8 md:grid-cols-12">
            <div className="space-y-6 text-sm md:col-span-5">
              <div>
                <p className="mono-label text-[var(--accent)]">EDUCATION</p>
                <p className="mt-2 font-medium text-[var(--ink)]">{PROFILE.education.degree}</p>
                <p className="text-[var(--ink-secondary)]">{PROFILE.education.institution}</p>
                <p className="mono-label mt-1 text-[var(--muted)]">
                  {PROFILE.education.period} · EXPECTED {PROFILE.education.graduationYear}
                </p>
              </div>
              <div>
                <p className="mono-label text-[var(--accent)]">CORE STACK</p>
                <p className="mt-2 leading-relaxed text-[var(--ink-secondary)]">
                  C++, C, Python, JavaScript, HTML, CSS, FastAPI, Jinja2, DSA, OOP, STL, Linked
                  Lists, DBMS, SQLite, SQLAlchemy, Git, GitHub, Pytest, scikit-learn.
                </p>
              </div>
              <div>
                <p className="mono-label text-[var(--accent)]">PROBLEM SOLVING</p>
                <p className="mt-2 text-[var(--ink-secondary)]">
                  LeetCode 100+ solved ({PROFILE.leetcodeSnapshot.totalSolved} verified:{' '}
                  {PROFILE.leetcodeSnapshot.easy}E / {PROFILE.leetcodeSnapshot.medium}M /{' '}
                  {PROFILE.leetcodeSnapshot.hard}H) · {PROFILE.leetcodeSnapshot.badges[0]}.
                </p>
              </div>
            </div>

            <div className="md:col-span-7">
              <p className="mono-label text-[var(--accent)]">SELECTED PROJECTS</p>
              <div className="mt-3 divide-y divide-[var(--line)]">
                {PROJECTS.map((project) => (
                  <div key={project.slug} className="py-4 first:pt-0 last:pb-0">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="font-display text-2xl text-[var(--ink)]">{project.title}</h4>
                      <span className="mono-label text-[var(--muted)]">{project.status}</span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
                      {project.shortDescription}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <p className="mono-label mt-8 border-t border-[var(--line)] pt-4 text-[var(--muted)]">
            NOTE: TEMPLATE PDF ACTIVE — REPLACE /PUBLIC/RESUME/{PROFILE.resumeFileName} WHEN FINAL PDF IS READY.
          </p>
        </div>
      </div>
    </section>
  )
}
