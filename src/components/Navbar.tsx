import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Command, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { PROFILE } from '../data/profile'

interface NavbarProps {
  onOpenPalette: () => void
  onOpenBrief: () => void
}

const LINKS = [
  { id: 'projects', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'labs', label: 'Lab' },
  { id: 'journey', label: 'Journey' },
  { id: 'resume', label: 'Resume' },
]

export function Navbar({ onOpenPalette, onOpenBrief }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const isHome = location.pathname === '/'

  const jump = (id: string) => {
    setMobileOpen(false)
    if (isHome) {
      if (id === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      } else {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
      return
    }
    navigate(id === 'home' ? '/' : `/#${id}`)
  }

  return (
    <header className="fixed top-4 right-4 left-4 z-50 mx-auto max-w-[1180px] sm:right-6 sm:left-6">
      <div className="refined-nav flex h-[60px] items-center justify-between rounded-[12px] px-4 sm:h-[64px] sm:px-6">
        {/* Serif Wordmark */}
        <button
          type="button"
          onClick={() => jump('home')}
          className="font-display text-[1.45rem] tracking-[-0.02em] text-[var(--ink)] transition-colors hover:text-[var(--accent)] sm:text-[1.6rem]"
          aria-label="Ronak Thakur — Home"
        >
          {PROFILE.name}
        </button>

        {/* Desktop Minimal Nav */}
        <nav aria-label="Main navigation" className="hidden items-center gap-6 md:flex">
          {LINKS.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => jump(link.id)}
              className="text-[13px] font-medium text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink)]"
            >
              {link.label}
            </button>
          ))}

          <button
            type="button"
            onClick={onOpenPalette}
            title="Quick Command Menu (Ctrl+K / Cmd+K)"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--line)] text-[var(--muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            aria-label="Open command menu"
          >
            <Command className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={() => jump('contact')}
            className="pill-cta h-9 px-4 text-[12.5px] font-medium"
          >
            <span>Let&apos;s talk</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </nav>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className="inline-flex h-9 w-9 items-center justify-center rounded-[10px] border border-[var(--line)] text-[var(--ink)] md:hidden"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="refined-nav mt-2 rounded-[12px] p-3 md:hidden"
          >
            <nav className="flex flex-col gap-1">
              {LINKS.map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => jump(link.id)}
                  className="rounded-lg px-3.5 py-2.5 text-left text-sm text-[var(--ink-secondary)] transition-colors hover:bg-white/5 hover:text-[var(--ink)]"
                >
                  {link.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false)
                  onOpenBrief()
                }}
                className="rounded-lg px-3.5 py-2.5 text-left text-sm text-[var(--accent)] hover:bg-white/5"
              >
                30s Recruiter Brief ↗
              </button>
              <button
                type="button"
                onClick={() => jump('contact')}
                className="pill-cta mt-2 h-10 w-full text-sm font-medium"
              >
                <span>Let&apos;s talk</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
