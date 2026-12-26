import { useEffect, useState } from 'react'

const KEY = 'rt-motion'

export function useMotionPref() {
  const [motionOn, setMotionOn] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
    try {
      return window.localStorage.getItem(KEY) !== 'off'
    } catch {
      return true
    }
  })

  useEffect(() => {
    document.documentElement.setAttribute('data-motion', motionOn ? 'on' : 'off')
    try {
      window.localStorage.setItem(KEY, motionOn ? 'on' : 'off')
    } catch {
      // Ignore storage errors
    }
  }, [motionOn])

  const toggleMotion = () => setMotionOn((prev) => !prev)

  return { motionOn, toggleMotion }
}
