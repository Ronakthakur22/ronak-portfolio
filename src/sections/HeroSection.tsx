import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { HalftonePortraitCanvas } from '../components/HalftonePortraitCanvas'
import { PROFILE } from '../data/profile'
import type { ThemeMode } from '../hooks/useTheme'

interface HeroSectionProps {
  theme: ThemeMode
}

export function HeroSection({ theme }: HeroSectionProps) {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[var(--bg)] pt-24 pb-8"
    >
      <div aria-hidden="true" className="hero-hairline-grid pointer-events-none absolute inset-0" />

      {/* Top Meta Strip */}
      <div className="container-noir relative z-20 flex flex-wrap items-center justify-between gap-3 pt-1">
        <span className="mono-label inline-flex items-center gap-2 text-[var(--ink-secondary)]">
          <span className="inline-block h-[6px] w-[6px] rounded-full bg-[var(--accent)]" aria-hidden="true" />
          <span>SOFTWARE. SECURITY. AI SAFETY.</span>
        </span>
        <span className="mono-label text-[var(--muted)]">FARIDABAD, IN · JIIT NOIDA</span>
      </div>

      {/* Center Halftone Portrait & Monumental Serif Name */}
      <div className="container-noir relative z-10 flex flex-1 flex-col items-center justify-center py-4 text-center">
        <div className="relative flex flex-col items-center">
          <HalftonePortraitCanvas theme={theme} />

          <div className="relative z-20 -mt-10 sm:-mt-14">
            <p className="mono-label mb-2 inline-block rounded-full bg-[var(--badge-bg)] px-3 py-0.5 text-[var(--ink-secondary)] backdrop-blur-xs">
              BTECH CSE · {PROFILE.education.shortInstitution} · {PROFILE.education.graduationYear}
            </p>
            <h1 className="serif-title text-[clamp(3.4rem,9vw,7.8rem)] leading-[0.94] tracking-[-0.045em] text-[var(--ink)]">
              Ronak <em className="font-normal italic">Thakur</em>
            </h1>
          </div>
        </div>

        <p className="mt-5 max-w-lg text-[0.98rem] leading-relaxed text-[var(--ink-secondary)] sm:text-[1.08rem]">
          Computer Science Engineering student building software systems
          <br className="hidden sm:inline" /> and exploring cybersecurity &amp; AI security.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-6">
          <button
            type="button"
            onClick={() => scrollTo('projects')}
            className="pill-cta h-11 cursor-pointer px-6 text-[13.5px] font-medium"
          >
            <span>View projects</span>
            <ArrowDown className="h-3.5 w-3.5" />
          </button>

          <a
            href={PROFILE.resumePdfPath}
            target="_blank"
            rel="noopener noreferrer"
            className="editorial-link text-[13.5px] font-medium"
          >
            <span>Download resume</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {/* Clean Bottom Rail */}
      <div className="container-noir relative z-20 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--line)] pt-4">
        <button
          type="button"
          onClick={() => scrollTo('proof')}
          className="mono-label inline-flex cursor-pointer items-center gap-1.5 text-[var(--muted)] transition-colors hover:text-[var(--ink)]"
        >
          <span>SCROLL TO EXPLORE</span>
          <span>↓</span>
        </button>
        <span className="mono-label text-[var(--accent)]">{PROFILE.availability}</span>
      </div>
    </section>
  )
}
