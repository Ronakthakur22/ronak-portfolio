import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowUpRight,
  Compass,
  FileText,
  FolderGit2,
  Moon,
  Search,
  Sun,
  Terminal,
} from 'lucide-react'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { NAV_ITEMS, PROFILE } from '../data/profile'
import { PROJECTS } from '../data/projects'
import type { ThemeMode } from '../hooks/useTheme'

interface CommandPaletteProps {
  open: boolean
  onClose: () => void
  theme: ThemeMode
  onToggleTheme: () => void
}

interface PaletteAction {
  id: string
  group: string
  label: string
  subtitle?: string
  icon: typeof Compass
  external?: boolean
  perform: () => void
}

export function CommandPalette({ open, onClose, theme, onToggleTheme }: CommandPaletteProps) {
  const [query, setQuery] = useState('')
  const [selectedIndex, setSelectedIndex] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const navigate = useNavigate()
  const location = useLocation()

  const handleClose = useCallback(() => {
    setQuery('')
    setSelectedIndex(0)
    onClose()
  }, [onClose])

  const goToSection = useCallback(
    (sectionId: string) => {
      handleClose()
      if (location.pathname === '/') {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      } else {
        navigate(sectionId === 'home' ? '/' : `/#${sectionId}`)
      }
    },
    [handleClose, location.pathname, navigate],
  )

  const actions = useMemo<PaletteAction[]>(() => {
    const sections: PaletteAction[] = NAV_ITEMS.map((item) => ({
      id: `nav-${item.id}`,
      group: 'Navigation',
      label: `Go to ${item.label}`,
      subtitle: `#${item.id}`,
      icon: Compass,
      perform: () => goToSection(item.id),
    }))

    const projects: PaletteAction[] = PROJECTS.map((project) => ({
      id: `project-${project.slug}`,
      group: 'Projects',
      label: project.shortTitle,
      subtitle: project.title,
      icon: FolderGit2,
      perform: () => {
        handleClose()
        navigate(`/projects/${project.slug}`)
      },
    }))

    const quick: PaletteAction[] = [
      {
        id: 'terminal',
        group: 'Actions',
        label: 'Open Interactive Terminal',
        subtitle: 'Run commands like skills, projects, leetcode',
        icon: Terminal,
        perform: () => goToSection('terminal'),
      },
      {
        id: 'theme',
        group: 'Actions',
        label: theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode',
        subtitle: 'Persists in localStorage',
        icon: theme === 'light' ? Moon : Sun,
        perform: () => {
          onToggleTheme()
          handleClose()
        },
      },
      {
        id: 'resume',
        group: 'Actions',
        label: 'View Resume PDF',
        subtitle: PROFILE.resumeFileName,
        icon: FileText,
        external: true,
        perform: () => {
          window.open(PROFILE.resumePdfPath, '_blank', 'noopener,noreferrer')
          handleClose()
        },
      },
      {
        id: 'ext-github',
        group: 'Profiles',
        label: 'GitHub',
        subtitle: PROFILE.profiles.github.handle,
        icon: ArrowUpRight,
        external: true,
        perform: () => {
          window.open(PROFILE.profiles.github.url, '_blank', 'noopener,noreferrer')
          handleClose()
        },
      },
      {
        id: 'ext-linkedin',
        group: 'Profiles',
        label: 'LinkedIn',
        subtitle: PROFILE.profiles.linkedin.handle,
        icon: ArrowUpRight,
        external: true,
        perform: () => {
          window.open(PROFILE.profiles.linkedin.url, '_blank', 'noopener,noreferrer')
          handleClose()
        },
      },
      {
        id: 'ext-leetcode',
        group: 'Profiles',
        label: 'LeetCode',
        subtitle: `${PROFILE.leetcodeSnapshot.milestoneLabel} problems solved`,
        icon: ArrowUpRight,
        external: true,
        perform: () => {
          window.open(PROFILE.profiles.leetcode.url, '_blank', 'noopener,noreferrer')
          handleClose()
        },
      },
    ]

    return [...sections, ...projects, ...quick]
  }, [theme, goToSection, navigate, handleClose, onToggleTheme])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return actions
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        (a.subtitle?.toLowerCase().includes(q) ?? false) ||
        a.group.toLowerCase().includes(q),
    )
  }, [actions, query])

  useEffect(() => {
    if (open) {
      const timer = window.setTimeout(() => inputRef.current?.focus(), 20)
      return () => window.clearTimeout(timer)
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        handleClose()
      } else if (e.key === 'ArrowDown') {
        e.preventDefault()
        setSelectedIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0))
      } else if (e.key === 'ArrowUp') {
        e.preventDefault()
        setSelectedIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0,
        )
      } else if (e.key === 'Enter' && filtered[selectedIndex]) {
        e.preventDefault()
        filtered[selectedIndex].perform()
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [open, filtered, selectedIndex, handleClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={handleClose}
          className="fixed inset-0 z-[90] flex items-start justify-center bg-slate-950/45 px-4 pt-[12vh] backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)] shadow-[var(--shadow-md)]"
          >
            <div className="flex items-center gap-3 border-b border-[var(--line)] px-4 py-3.5">
              <Search className="h-4 w-4 shrink-0 text-[var(--ink-muted)]" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value)
                  setSelectedIndex(0)
                }}
                placeholder="Jump to a section, project, or profile..."
                className="w-full bg-transparent text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:outline-none"
              />
              <kbd className="rounded-md border border-[var(--line)] bg-[var(--surface-subtle)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--ink-muted)]">
                ESC
              </kbd>
            </div>

            <div className="max-h-[58vh] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="px-4 py-8 text-center text-sm text-[var(--ink-muted)]">
                  No matching commands for “{query}”.
                </p>
              ) : (
                filtered.map((action, idx) => {
                  const Icon = action.icon
                  const selected = idx === selectedIndex
                  return (
                    <button
                      key={action.id}
                      type="button"
                      onMouseEnter={() => setSelectedIndex(idx)}
                      onClick={action.perform}
                      className={`flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left transition-colors ${
                        selected
                          ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                          : 'text-[var(--ink-secondary)] hover:bg-[var(--surface-subtle)]'
                      }`}
                    >
                      <span className="flex min-w-0 items-center gap-3">
                        <Icon className="h-4 w-4 shrink-0 opacity-80" />
                        <span className="min-w-0">
                          <span className="block truncate text-sm font-medium">{action.label}</span>
                          {action.subtitle && (
                            <span className="block truncate text-xs text-[var(--ink-muted)]">
                              {action.subtitle}
                            </span>
                          )}
                        </span>
                      </span>
                      <span className="shrink-0 font-mono text-[10px] tracking-wider uppercase text-[var(--ink-muted)]">
                        {action.group}
                      </span>
                    </button>
                  )
                })
              )}
            </div>

            <div className="flex items-center justify-between border-t border-[var(--line)] bg-[var(--surface-subtle)]/60 px-4 py-2 font-mono text-[11px] text-[var(--ink-muted)]">
              <span>↑↓ navigate · ↵ select</span>
              <span>Ronak Thakur Portfolio</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
