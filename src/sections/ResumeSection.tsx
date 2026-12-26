import { ArrowUpRight, Download, UserPlus } from 'lucide-react'
import { ChapterHeader } from '../components/ChapterHeader'
import { PROFILE } from '../data/profile'
import { useToast } from '../hooks/useToast'
import { downloadVCard } from '../utils/vcard'

export function ResumeSection() {
  const { showToast } = useToast()

  return (
    <section id="resume" className="bg-[var(--bg)] pb-24 sm:pb-28">
      <div className="container-noir">
        <ChapterHeader index="05" label="RESUME" rightMeta="ONE-CLICK ACCESS" />

        <div className="surface-card flex flex-col justify-between gap-8 rounded-2xl p-6 sm:p-10 lg:flex-row lg:items-center">
          <div className="max-w-xl">
            <h2 className="serif-title text-[clamp(2.4rem,4.4vw,3.6rem)] text-[var(--ink)]">
              Curriculum <em className="font-normal italic">Vitae.</em>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
              Concise single-page summary covering education ({PROFILE.education.shortDegree},{' '}
              {PROFILE.education.shortInstitution}, {PROFILE.education.graduationYear}), verified
              projects, technical stack, and LeetCode problem solving.
            </p>
            <p className="mono-label mt-3 text-[var(--muted)]">
              File: /public/resume/{PROFILE.resumeFileName} (replace with final PDF anytime)
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={PROFILE.resumePdfPath}
              target="_blank"
              rel="noopener noreferrer"
              className="pill-cta h-11 px-5 text-xs font-medium"
            >
              <span>View PDF</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <a
              href={PROFILE.resumePdfPath}
              download={PROFILE.resumeFileName}
              className="inline-flex h-11 items-center gap-2 rounded-full bg-[var(--ink)] px-5 text-xs font-semibold text-[var(--bg)] transition-opacity hover:opacity-90"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download</span>
            </a>

            <button
              type="button"
              onClick={() => {
                downloadVCard()
                showToast('Saved Ronak_Thakur.vcf contact card')
              }}
              className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-full border border-[var(--line-strong)] px-4 text-xs font-medium text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <UserPlus className="h-3.5 w-3.5" />
              <span>Save vCard</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
