import { AnimatePresence, motion } from 'framer-motion'
import { Keyboard, X } from 'lucide-react'
import { useEffect } from 'react'

interface KeyboardShortcutsModalProps {
  open: boolean
  onClose: () => void
}

const SHORTCUTS = [
  { keys: ['Ctrl', 'K'], label: 'Open Command Palette (⌘K on Mac)' },
  { keys: ['B'], label: 'Open 30-Second Recruiter Brief' },
  { keys: ['T'], label: 'Toggle Light / Dark theme' },
  { keys: ['M'], label: 'Switch Recruiter / Engineer view mode' },
  { keys: ['?'], label: 'Toggle this shortcuts guide' },
  { keys: ['Esc'], label: 'Close any open modal or palette' },
]

export function KeyboardShortcutsModal({ open, onClose }: KeyboardShortcutsModalProps) {
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Keyboard shortcuts"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-slate-950/45 px-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            onClick={(e) => e.stopPropagation()}
            className="surface-card w-full max-w-md rounded-3xl p-6 shadow-[var(--shadow-md)]"
          >
            <div className="flex items-center justify-between border-b border-[var(--line)] pb-4">
              <div className="flex items-center gap-2 text-sm font-bold text-[var(--ink)]">
                <Keyboard className="h-4 w-4 text-[var(--accent)]" />
                Keyboard Shortcuts
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close shortcuts guide"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--line)] text-[var(--ink-muted)] hover:text-[var(--ink)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <ul className="mt-4 space-y-2.5">
              {SHORTCUTS.map((item) => (
                <li
                  key={item.label}
                  className="flex items-center justify-between gap-4 text-xs text-[var(--ink-secondary)]"
                >
                  <span>{item.label}</span>
                  <span className="flex shrink-0 items-center gap-1">
                    {item.keys.map((k) => (
                      <kbd
                        key={k}
                        className="rounded-md border border-[var(--line-strong)] bg-[var(--surface-subtle)] px-2 py-0.5 font-mono text-[10.5px] font-semibold text-[var(--ink)]"
                      >
                        {k}
                      </kbd>
                    ))}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
