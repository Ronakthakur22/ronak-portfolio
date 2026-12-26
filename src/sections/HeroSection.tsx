import { motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Sparkles } from 'lucide-react'
import { HalftonePortraitCanvas } from '../components/HalftonePortraitCanvas'
import { PROFILE } from '../data/profile'

interface HeroSectionProps {
  motionOn: boolean
  onOpenBrief: () => void
}

export function HeroSection({ motionOn, onOpenBrief }: HeroSectionProps) {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[var(--bg)] pt-22 pb-16"
    >
      {/* Subtle 4-column vertical hairline grid */}
      <div aria-hidden="true" className="hero-hairline-grid pointer-events-none absolute inset-0" />

      {/* Top Meta Strip */}
      <div className="container-noir relative z-20 flex flex-wrap items-center justify-between gap-3 pt-1">
        <span className="mono-label inline-flex items-center gap-2 text-[var(--ink-secondary)]">
          <span className="inline-block h-[6px] w-[6px] rounded-full bg-[var(--accent)]" aria-hidden="true" />
          <span>SOFTWARE. SECURITY. AI SAFETY.</span>
        </span>
        <span className="mono-label text-[var(--muted)]">
          FARIDABAD, IN · JIIT NOIDA
        </span>
      </div>

      {/* Left Margin Vertical Rail (desktop) */}
      <aside
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-[var(--gutter)] z-20 hidden -translate-y-1/2 flex-col gap-5 lg:flex"
      >
        <span className="mono-label text-[var(--accent)]">01 / PRESENCE</span>
        <span className="font-mono text-sm text-[var(--ink-secondary)]">+</span>
        <div className="mono-label space-y-0.5 text-[var(--muted)]">
          <p>SYSTEMS</p>
          <p>SECURITY</p>
          <p>AI SAFETY</p>
        </div>
      </aside>

      {/* Center Portrait + Monumental Overlapping Serif Name */}
      <div className="container-noir relative z-10 flex flex-1 flex-col items-center justify-center py-2 text-center">
        <div className="relative flex flex-col items-center">
          {/* Interactive monochrome halftone stipple portrait */}
          <motion.div
            initial={motionOn ? { opacity: 0, scale: 0.97 } : false}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex items-center justify-center"
          >
            <HalftonePortraitCanvas motionOn={motionOn} />
          </motion.div>

          {/* Editorial Name cleanly overlapping faded lower edge */}
          <motion.div
            initial={motionOn ? { opacity: 0, y: 20 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-20 -mt-10 sm:-mt-14 lg:-mt-16"
          >
            <p className="mono-label mb-2 inline-block rounded-full bg-[#030303]/85 px-3 py-0.5 text-[var(--ink-secondary)] backdrop-blur-xs">
              A SECURITY-FIRST PERSPECTIVE ON SOFTWARE
            </p>
            <h1 className="serif-title text-[clamp(3.4rem,9vw,8.4rem)] leading-[0.94] tracking-[-0.05em] text-[var(--ink)]">
              Ronak <em className="font-normal italic">Thakur</em>
            </h1>
          </motion.div>
        </div>

        {/* Centered Tagline */}
        <motion.p
          initial={motionOn ? { opacity: 0, y: 14 } : false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="mt-4 max-w-xl text-[0.95rem] leading-relaxed text-[var(--ink-secondary)] sm:text-[1.08rem]"
        >
          I build software, explore cybersecurity,
          <br className="hidden sm:inline" /> and work toward becoming an AI Security Engineer.
        </motion.p>

        {/* Actions */}
        <motion.div
          initial={motionOn ? { opacity: 0, y: 12 } : false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 flex flex-wrap items-center justify-center gap-5"
        >
          <button
            type="button"
            onClick={() => scrollTo('projects')}
            className="pill-cta h-10 px-6 text-[13.5px] font-medium sm:h-11"
          >
            <span>Explore my work</span>
            <ArrowDown className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={() => scrollTo('contact')}
            className="editorial-link text-[13.5px] font-medium"
          >
            <span>Start a conversation</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={onOpenBrief}
            className="mono-label inline-flex items-center gap-1.5 text-[var(--accent)] transition-opacity hover:opacity-80"
          >
            <Sparkles className="h-3 w-3" />
            <span>30s Brief</span>
          </button>
        </motion.div>
      </div>

      {/* Bottom Hero Rail (padded cleanly away from fixed bottom-right MOTION ON pill) */}
      <div className="container-noir relative z-20 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--line)]/60 pt-3.5 lg:pr-36">
        <button
          type="button"
          onClick={() => scrollTo('proof')}
          className="mono-label inline-flex items-center gap-1.5 text-[var(--muted)] transition-colors hover:text-[var(--ink)]"
        >
          <span>SCROLL TO DISCOVER</span>
          <span>↓</span>
        </button>
        <span className="mono-label hidden text-[var(--muted)] sm:inline">
          BTECH CSE · {PROFILE.education.period} · CLASS OF {PROFILE.education.graduationYear}
        </span>
        <span className="mono-label text-[var(--accent)]">
          {PROFILE.availability} ↗
        </span>
      </div>
    </section>
  )
}
