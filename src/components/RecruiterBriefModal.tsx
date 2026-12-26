import { AnimatePresence, motion } from 'framer-motion'
import {
  Check,
  Copy,
  Download,
  FileText,
  Mail,
  MapPin,
  Phone,
  Sparkles,
  UserPlus,
  X,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { PROFILE } from '../data/profile'
import { downloadVCard, getRecruiterSummaryText } from '../utils/vcard'
import { GitHubIcon, LeetCodeIcon, LinkedInIcon } from './BrandIcons'
import { useToast } from '../hooks/useToast'

interface RecruiterBriefModalProps {
  open: boolean
  onClose: () => void
}

export function RecruiterBriefModal({ open, onClose }: RecruiterBriefModalProps) {
  const [copied, setCopied] = useState(false)
  const { showToast } = useToast()

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(getRecruiterSummaryText())
      setCopied(true)
      showToast('Recruiter summary copied to clipboard')
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      showToast('Could not access clipboard', 'info')
    }
  }

  const handleSaveVCard = () => {
    downloadVCard()
    showToast('Saved Ronak_Thakur.vcf contact card')
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="30-Second Recruiter Brief"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-slate-950/50 px-4 py-6 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="surface-card max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-6 shadow-[var(--shadow-md)] sm:p-8"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[var(--line)] pb-5">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-soft)] px-3 py-1 font-mono text-[11px] font-medium text-[var(--accent)]">
                  <Sparkles className="h-3 w-3" />
                  30-Second Recruiter Brief
                </span>
                <h2 className="mt-3 text-2xl font-extrabold tracking-[-0.03em] text-[var(--ink)] sm:text-3xl">
                  {PROFILE.name}
                </h2>
                <p className="mt-1 text-sm text-[var(--ink-secondary)]">{PROFILE.identityLine}</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close recruiter brief"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--surface-subtle)] text-[var(--ink-muted)] transition-colors hover:text-[var(--ink)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Key Facts Grid */}
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface-subtle)]/65 p-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                  Education
                </p>
                <p className="mt-1 text-sm font-bold text-[var(--ink)]">
                  {PROFILE.education.shortDegree} · {PROFILE.education.shortInstitution}
                </p>
                <p className="text-xs text-[var(--ink-muted)]">
                  {PROFILE.education.period} · Class of {PROFILE.education.graduationYear}
                </p>
              </div>
              <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface-subtle)]/65 p-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                  Availability &amp; Location
                </p>
                <p className="mt-1 text-sm font-bold text-[var(--success)]">{PROFILE.availability}</p>
                <p className="mt-0.5 inline-flex items-center gap-1 text-xs text-[var(--ink-muted)]">
                  <MapPin className="h-3 w-3" />
                  {PROFILE.location} (College: {PROFILE.collegeLocation})
                </p>
              </div>
              <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface-subtle)]/65 p-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                  Problem Solving
                </p>
                <p className="mt-1 text-sm font-bold text-[var(--ink)]">
                  {PROFILE.leetcodeSnapshot.milestoneLabel} LeetCode Problems Solved
                </p>
                <p className="text-xs text-[var(--ink-muted)]">
                  {PROFILE.leetcodeSnapshot.easy}E / {PROFILE.leetcodeSnapshot.medium}M /{' '}
                  {PROFILE.leetcodeSnapshot.hard}H · {PROFILE.leetcodeSnapshot.badges[0]}
                </p>
              </div>
              <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface-subtle)]/65 p-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                  Verified Stack
                </p>
                <p className="mt-1 text-sm font-bold text-[var(--ink)]">
                  C++, C, Python, JavaScript
                </p>
                <p className="text-xs text-[var(--ink-muted)]">
                  FastAPI, SQLite, DSA, OOP, STL, Git, scikit-learn
                </p>
              </div>
            </div>

            {/* 3 Flagship Highlights */}
            <div className="mt-6 rounded-2xl border border-[var(--line)] bg-[var(--bg)] p-4">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                Why Shortlist Ronak
              </p>
              <ul className="mt-2.5 space-y-2 text-sm text-[var(--ink-secondary)]">
                <li className="flex items-start gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                  <span>
                    <strong className="text-[var(--ink)]">AI-NIDS:</strong> Hybrid C++17 + Python ML
                    intrusion detector (296/296 C++ checks, 31 Python tests OK).
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                  <span>
                    <strong className="text-[var(--ink)]">HostelHub AI Secure:</strong> FastAPI +
                    12-table DBMS + prompt-injection &amp; PII pipeline (289/292 tests pass).
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                  <span>
                    <strong className="text-[var(--ink)]">Transparent Engineering:</strong> Every
                    repository documents real test numbers and known limitations openly.
                  </span>
                </li>
              </ul>
            </div>

            {/* Action Buttons */}
            <div className="mt-6 flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={handleCopySummary}
                className="inline-flex h-10 items-center gap-2 rounded-full bg-[var(--accent)] px-4 text-xs font-semibold text-[#030303] transition-colors hover:bg-[var(--accent-hover)]"
              >
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copied ? 'Copied Summary' : 'Copy Summary'}</span>
              </button>

              <button
                type="button"
                onClick={handleSaveVCard}
                className="inline-flex h-10 items-center gap-2 rounded-full border border-[var(--line-strong)] bg-[var(--surface)] px-4 text-xs font-semibold text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <UserPlus className="h-3.5 w-3.5" />
                <span>Save Contact (.vcf)</span>
              </button>

              <a
                href={PROFILE.resumePdfPath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-full border border-[var(--line-strong)] bg-[var(--surface)] px-4 text-xs font-semibold text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <FileText className="h-3.5 w-3.5" />
                <span>View Resume</span>
              </a>

              <a
                href={PROFILE.resumePdfPath}
                download={PROFILE.resumeFileName}
                className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[var(--ink)] px-4 text-xs font-semibold text-[var(--bg)] transition-opacity hover:opacity-90"
              >
                <Download className="h-3.5 w-3.5" />
                <span>PDF</span>
              </a>
            </div>

            {/* Direct Links Footer */}
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[var(--line)] pt-4 text-xs text-[var(--ink-muted)]">
              <a
                href={`mailto:${PROFILE.contactEmail}`}
                className="inline-flex items-center gap-1.5 hover:text-[var(--accent)]"
              >
                <Mail className="h-3.5 w-3.5" />
                {PROFILE.contactEmail}
              </a>
              <a
                href={PROFILE.phoneHref}
                className="inline-flex items-center gap-1.5 hover:text-[var(--accent)]"
              >
                <Phone className="h-3.5 w-3.5" />
                {PROFILE.phone}
              </a>
              <a
                href={PROFILE.profiles.github.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[var(--accent)]"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                GitHub
              </a>
              <a
                href={PROFILE.profiles.linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[var(--accent)]"
              >
                <LinkedInIcon className="h-3.5 w-3.5" />
                LinkedIn
              </a>
              <a
                href={PROFILE.profiles.leetcode.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[var(--accent)]"
              >
                <LeetCodeIcon className="h-3.5 w-3.5" />
                LeetCode
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
