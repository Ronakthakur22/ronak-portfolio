import { AnimatePresence, motion } from 'framer-motion'
import { ArrowDownRight, Download, Mail, Shield, Sparkles, UserPlus } from 'lucide-react'
import { useEffect, useState } from 'react'
import { GitHubIcon, LeetCodeIcon, LinkedInIcon } from '../components/BrandIcons'
import { HeroVisual } from '../components/HeroVisual'
import { useToast } from '../hooks/useToast'
import { PROFILE } from '../data/profile'
import type { PortfolioMode } from '../hooks/usePortfolioMode'
import { EASE_PREMIUM } from '../styles/motion'
import { downloadVCard } from '../utils/vcard'

interface HeroSectionProps {
  mode: PortfolioMode
  onOpenBrief: () => void
}

export function HeroSection({ mode, onOpenBrief }: HeroSectionProps) {
  const [phraseIdx, setPhraseIdx] = useState(0)
  const { showToast } = useToast()

  useEffect(() => {
    const interval = window.setInterval(() => {
      setPhraseIdx((prev) => (prev + 1) % PROFILE.rotatingStatements.length)
    }, 3000)
    return () => window.clearInterval(interval)
  }, [])

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const handleSaveContact = () => {
    downloadVCard()
    showToast('Saved Ronak_Thakur.vcf contact card')
  }

  return (
    <section
      id="home"
      className="hero-ambient relative flex min-h-[100svh] items-center pt-24 pb-16 sm:pt-28 sm:pb-24"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 px-5 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Editorial Column */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE_PREMIUM }}
            className="flex flex-wrap items-center gap-x-4 gap-y-2"
          >
            <span className="font-mono text-[11px] font-semibold tracking-[0.16em] uppercase text-[var(--ink-muted)]">
              {PROFILE.roleLabel}
            </span>
            <span
              className="hidden h-3 w-px bg-[var(--line-strong)] sm:inline-block"
              aria-hidden="true"
            />
            <span className="inline-flex items-center gap-2 text-xs font-medium text-[var(--success)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--success)]" aria-hidden="true" />
              {PROFILE.availability}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.06, ease: EASE_PREMIUM }}
            className="mt-6 text-[2.45rem] leading-[1.06] font-extrabold tracking-[-0.04em] text-[var(--ink)] sm:text-5xl lg:text-[3.65rem]"
          >
            {PROFILE.headline}
          </motion.h1>

          {/* Animated statement sequence */}
          <div className="mt-4 flex h-[2.4rem] items-center overflow-hidden sm:h-[2.85rem]">
            <AnimatePresence mode="wait">
              <motion.p
                key={PROFILE.rotatingStatements[phraseIdx]}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.36, ease: EASE_PREMIUM }}
                className="text-2xl font-semibold tracking-[-0.03em] text-[var(--accent)] sm:text-[2rem]"
              >
                {PROFILE.rotatingStatements[phraseIdx]}
              </motion.p>
            </AnimatePresence>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14, ease: EASE_PREMIUM }}
            className="mt-5 max-w-[56ch] text-base leading-[1.7] text-[var(--ink-secondary)] sm:text-[1.08rem]"
          >
            {PROFILE.heroIntro}
          </motion.p>

          {/* Mode-aware quick context ribbon */}
          {mode === 'engineer' && (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 flex flex-wrap items-center gap-2 font-mono text-[11px] text-[var(--ink-muted)]"
            >
              <span className="rounded-md border border-[var(--line)] bg-[var(--surface)] px-2 py-0.5 text-[var(--accent)]">
                engineer_mode
              </span>
              <span>cpp/src/ · app/security/ · scikit-learn · SQLite triggers</span>
            </motion.div>
          )}

          {/* Primary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.22, ease: EASE_PREMIUM }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <button
              type="button"
              onClick={() => scrollTo('projects')}
              className="inline-flex h-11 items-center gap-2 rounded-full bg-[var(--ink)] px-6 text-sm font-semibold text-[var(--bg)] shadow-[var(--shadow-xs)] transition-all hover:-translate-y-0.5 hover:opacity-92 active:scale-[0.98]"
            >
              <span>Explore My Work</span>
              <ArrowDownRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={onOpenBrief}
              className="inline-flex h-11 items-center gap-2 rounded-full bg-[var(--accent)] px-5 text-sm font-semibold text-white shadow-[var(--shadow-xs)] transition-all hover:-translate-y-0.5 hover:bg-[var(--accent-hover)] active:scale-[0.98]"
            >
              <Sparkles className="h-4 w-4" />
              <span>30s Recruiter Brief</span>
            </button>

            <a
              href={PROFILE.resumePdfPath}
              download={PROFILE.resumeFileName}
              className="inline-flex h-11 items-center gap-2 rounded-full border border-[var(--line-strong)] bg-[var(--surface)] px-5 text-sm font-semibold text-[var(--ink)] transition-all hover:-translate-y-0.5 hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <Download className="h-4 w-4" />
              <span>Resume</span>
            </a>
          </motion.div>

          {/* Smart secondary feature buttons */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.28, ease: EASE_PREMIUM }}
            className="mt-4 flex flex-wrap items-center gap-2"
          >
            <button
              type="button"
              onClick={() => scrollTo('security-lab')}
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--surface)]/80 px-3.5 text-xs font-medium text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <Shield className="h-3.5 w-3.5 text-[var(--accent)]" />
              <span>Try AI Security Lab</span>
            </button>
            <button
              type="button"
              onClick={handleSaveContact}
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--surface)]/80 px-3.5 text-xs font-medium text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <UserPlus className="h-3.5 w-3.5" />
              <span>Save Contact (.vcf)</span>
            </button>
            <button
              type="button"
              onClick={() => scrollTo('contact')}
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--surface)]/80 px-3.5 text-xs font-medium text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <Mail className="h-3.5 w-3.5" />
              <span>Let&apos;s Connect</span>
            </button>
          </motion.div>

          {/* Social Profiles */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.34, ease: EASE_PREMIUM }}
            className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[var(--line)] pt-6"
          >
            <a
              href={PROFILE.profiles.github.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-[var(--ink-muted)] transition-colors hover:text-[var(--ink)]"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>GitHub</span>
            </a>
            <a
              href={PROFILE.profiles.linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-[var(--ink-muted)] transition-colors hover:text-[var(--ink)]"
            >
              <LinkedInIcon className="h-4 w-4" />
              <span>LinkedIn</span>
            </a>
            <a
              href={PROFILE.profiles.leetcode.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-[var(--ink-muted)] transition-colors hover:text-[var(--ink)]"
            >
              <LeetCodeIcon className="h-4 w-4" />
              <span>LeetCode</span>
              <span className="font-mono text-[11px] text-[var(--accent)]">100+</span>
            </a>
          </motion.div>
        </div>

        {/* Right Portrait & Network Visual */}
        <div className="lg:col-span-5">
          <HeroVisual />
        </div>
      </div>
    </section>
  )
}
