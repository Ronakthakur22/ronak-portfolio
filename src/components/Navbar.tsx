import { AnimatePresence, motion } from 'framer-motion'
import { Briefcase, Code2, Command, FileText, Keyboard, Menu, Moon, Sun, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { NAV_ITEMS, PROFILE, type NavSectionId } from '../data/profile'
import type { PortfolioMode } from '../hooks/usePortfolioMode'
import type { ThemeMode } from '../hooks/useTheme'

interface NavbarProps {
  theme: ThemeMode
  onToggleTheme: () => void
  mode: PortfolioMode
  onToggleMode: () => void
  activeSection: NavSectionId
  onOpenPalette: () => void
  onOpenShortcuts: () => void
  onOpenBrief: () => void
}

export function Navbar({
  theme,
  onToggleTheme,
  mode,
  onToggleMode,
  activeSection,
  onOpenPalette,
  onOpenShortcuts,
  onOpenBrief,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const isHome = location.pathname === '/'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNavClick = (sectionId: NavSectionId) => {
    setMobileOpen(false)
    if (isHome) {
      const el = document.getElementById(sectionId)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      } else if (sectionId === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
      return
    }
    navigate(sectionId === 'home' ? '/' : `/#${sectionId}`)
  }

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 ${
        scrolled ? 'glass-nav' : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-5 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="group inline-flex shrink-0 items-center gap-0.5 text-lg font-extrabold tracking-[-0.05em] text-[var(--ink)] transition-opacity hover:opacity-80"
          aria-label="Ronak Thakur — Home"
        >
          <span>RT</span>
          <span className="text-[var(--accent)]">.</span>
        </button>

        {/* Desktop Nav */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-0.5 xl:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = isHome && activeSection === item.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`relative rounded-full px-3 py-1.5 text-[13px] font-medium transition-colors ${
                  isActive
                    ? 'text-[var(--accent)]'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavIndicator"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-0 -z-10 rounded-full bg-[var(--accent-soft)]"
                  />
                )}
                {item.label}
              </button>
            )
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-1.5 lg:flex">
          <button
            type="button"
            onClick={onToggleMode}
            title="Switch Recruiter / Engineer View (Shortcut: M)"
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--surface)]/85 px-3 text-[11px] font-medium text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            {mode === 'recruiter' ? (
              <>
                <Briefcase className="h-3.5 w-3.5 text-[var(--accent)]" />
                <span>Recruiter</span>
              </>
            ) : (
              <>
                <Code2 className="h-3.5 w-3.5 text-[var(--accent)]" />
                <span>Engineer</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenPalette}
            title="Command Palette (Ctrl+K / Cmd+K)"
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--surface)]/85 px-3 text-xs font-medium text-[var(--ink-muted)] transition-colors hover:border-[var(--line-strong)] hover:text-[var(--ink)]"
          >
            <Command className="h-3.5 w-3.5" />
            <span className="font-mono text-[11px]">Ctrl K</span>
          </button>

          <button
            type="button"
            onClick={onOpenShortcuts}
            aria-label="Keyboard shortcuts"
            title="Keyboard Shortcuts (?)"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--surface)]/85 text-[var(--ink-muted)] transition-colors hover:border-[var(--line-strong)] hover:text-[var(--ink)]"
          >
            <Keyboard className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
            title="Toggle Theme (T)"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--surface)]/85 text-[var(--ink-muted)] transition-colors hover:border-[var(--line-strong)] hover:text-[var(--ink)]"
          >
            {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
          </button>

          <a
            href={PROFILE.resumePdfPath}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[var(--ink)] px-3.5 text-xs font-semibold text-[var(--bg)] transition-all hover:opacity-90"
          >
            <FileText className="h-3.5 w-3.5" />
            <span>Resume</span>
          </a>
        </div>

        {/* Mobile / Tablet Controls */}
        <div className="flex items-center gap-2 xl:hidden">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--surface)]/90 text-[var(--ink-muted)] lg:hidden"
          >
            {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--surface)]/90 text-[var(--ink)]"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="border-b border-[var(--line)] bg-[var(--bg)]/98 px-5 pt-3 pb-6 backdrop-blur-xl xl:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = isHome && activeSection === item.id
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 text-left text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                        : 'text-[var(--ink-secondary)] hover:bg-[var(--surface-subtle)] hover:text-[var(--ink)]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                )
              })}
            </nav>

            <div className="mt-4 flex flex-col gap-2 border-t border-[var(--line)] pt-4">
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onToggleMode()
                    setMobileOpen(false)
                  }}
                  className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 text-xs font-medium text-[var(--ink-secondary)]"
                >
                  {mode === 'recruiter' ? (
                    <>
                      <Briefcase className="h-3.5 w-3.5 text-[var(--accent)]" />
                      <span>Recruiter View</span>
                    </>
                  ) : (
                    <>
                      <Code2 className="h-3.5 w-3.5 text-[var(--accent)]" />
                      <span>Engineer View</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false)
                    onOpenBrief()
                  }}
                  className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl bg-[var(--accent)] px-3 text-xs font-semibold text-white"
                >
                  <span>30s Brief</span>
                </button>
              </div>
              <a
                href={PROFILE.resumePdfPath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[var(--ink)] px-4 text-sm font-semibold text-[var(--bg)]"
              >
                <FileText className="h-4 w-4" />
                <span>View Resume PDF</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false)
                  onOpenPalette()
                }}
                className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-4 text-xs font-medium text-[var(--ink-secondary)]"
              >
                <Command className="h-3.5 w-3.5" />
                <span>Quick Search / Commands</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
