import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react'
import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { PROFILE } from '../data/profile'
import type { ThemeMode } from '../hooks/useTheme'

interface NavbarProps {
  theme: ThemeMode
  onToggleTheme: () => void
}

const LINKS = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Work' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Journey' },
  { id: 'resume', label: 'Resume' },
]

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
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
    <header className="fixed top-4 right-4 left-4 z-50 mx-auto max-w-[1160px] sm:right-6 sm:left-6">
      <div className="refined-nav flex h-[60px] items-center justify-between rounded-[12px] px-4 sm:h-[64px] sm:px-6">
        <button
          type="button"
          onClick={() => jump('home')}
          className="font-display cursor-pointer text-[1.5rem] tracking-[-0.02em] text-[var(--ink)] transition-colors hover:text-[var(--accent)] sm:text-[1.65rem]"
          aria-label="Ronak Thakur — Home"
        >
          {PROFILE.name}
        </button>

        {/* Desktop Links + Theme Toggle + Let's talk */}
        <nav aria-label="Main navigation" className="hidden items-center gap-6 md:flex">
          {LINKS.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => jump(link.id)}
              className="cursor-pointer text-[13.5px] font-medium text-[var(--ink-secondary)] transition-colors hover:text-[var(--accent)]"
            >
              {link.label}
            </button>
          ))}

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--line)] bg-[var(--pill-bg)] text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => jump('contact')}
            className="pill-cta h-9 cursor-pointer px-4 text-[13px] font-medium"
          >
            <span>Let&apos;s talk</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </nav>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--line)] bg-[var(--pill-bg)] text-[var(--ink)]"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-[10px] border border-[var(--line)] text-[var(--ink)]"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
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
                  className="cursor-pointer rounded-lg px-3.5 py-2.5 text-left text-sm font-medium text-[var(--ink-secondary)] transition-colors hover:bg-[var(--accent-soft)] hover:text-[var(--ink)]"
                >
                  {link.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => jump('contact')}
                className="pill-cta mt-2 h-10 w-full cursor-pointer text-sm font-medium"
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
