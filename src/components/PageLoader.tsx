import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { PROFILE } from '../data/profile'

/**
 * Brief, understated initial brand mark reveal (<450ms).
 * Automatically skipped when prefers-reduced-motion is active or already seen in session.
 */
export function PageLoader() {
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return false
    try {
      return !window.sessionStorage.getItem('rt-loaded')
    } catch {
      return false
    }
  })

  useEffect(() => {
    if (!visible) return
    try {
      window.sessionStorage.setItem('rt-loaded', '1')
    } catch {
      // Ignore storage failures
    }
    const timer = window.setTimeout(() => setVisible(false), 380)
    return () => window.clearTimeout(timer)
  }, [visible])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[var(--bg)]"
        >
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22 }}
            className="flex flex-col items-center gap-3"
          >
            <span className="font-sans text-3xl font-extrabold tracking-[-0.05em] text-[var(--ink)]">
              {PROFILE.monogram}
            </span>
            <span className="h-[2px] w-10 overflow-hidden rounded-full bg-[var(--line)]">
              <motion.span
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 0.34, ease: 'easeOut' }}
                className="block h-full w-full bg-[var(--accent)]"
              />
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
