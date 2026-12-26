import { useEffect, useState } from 'react'

export type PortfolioMode = 'recruiter' | 'engineer'

const MODE_KEY = 'rt-portfolio-mode'

export function usePortfolioMode() {
  const [mode, setMode] = useState<PortfolioMode>(() => {
    if (typeof window === 'undefined') return 'recruiter'
    try {
      return window.localStorage.getItem(MODE_KEY) === 'engineer' ? 'engineer' : 'recruiter'
    } catch {
      return 'recruiter'
    }
  })

  useEffect(() => {
    try {
      window.localStorage.setItem(MODE_KEY, mode)
    } catch {
      // Ignore storage failures
    }
  }, [mode])

  const toggleMode = () => setMode((prev) => (prev === 'recruiter' ? 'engineer' : 'recruiter'))

  return { mode, setMode, toggleMode }
}
