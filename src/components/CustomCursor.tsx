import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

/**
 * Subtle desktop-only interactive cursor ring.
 * Never activates on touch devices or when reduced motion is preferred.
 */
export function CustomCursor() {
  const [enabled, setEnabled] = useState(false)
  const [visible, setVisible] = useState(false)
  const [hoveringInteractive, setHoveringInteractive] = useState(false)

  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const smoothX = useSpring(x, { stiffness: 420, damping: 32, mass: 0.45 })
  const smoothY = useSpring(y, { stiffness: 420, damping: 32, mass: 0.45 })

  useEffect(() => {
    const pointerQuery = window.matchMedia('(pointer: fine)')
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setEnabled(pointerQuery.matches && !motionQuery.matches)
    sync()
    pointerQuery.addEventListener('change', sync)
    motionQuery.addEventListener('change', sync)
    return () => {
      pointerQuery.removeEventListener('change', sync)
      motionQuery.removeEventListener('change', sync)
    }
  }, [])

  useEffect(() => {
    if (!enabled) return

    const onMove = (e: MouseEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
      if (!visible) setVisible(true)
      const target = e.target as HTMLElement | null
      const interactive = target?.closest('a, button, [role="button"], input, textarea, select')
      setHoveringInteractive(Boolean(interactive))
    }

    const onLeave = () => setVisible(false)
    window.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseleave', onLeave)
    return () => {
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseleave', onLeave)
    }
  }, [enabled, visible, x, y])

  if (!enabled) return null

  return (
    <motion.div
      aria-hidden="true"
      className="cursor-ring fixed top-0 left-0 z-[55] hidden rounded-full border border-[var(--accent)]/40 md:block"
      style={{
        x: smoothX,
        y: smoothY,
        translateX: '-50%',
        translateY: '-50%',
      }}
      animate={{
        opacity: visible ? (hoveringInteractive ? 0.85 : 0.4) : 0,
        width: hoveringInteractive ? 38 : 24,
        height: hoveringInteractive ? 38 : 24,
        backgroundColor: hoveringInteractive ? 'var(--accent-soft)' : 'transparent',
      }}
      transition={{ duration: 0.16, ease: 'easeOut' }}
    />
  )
}
