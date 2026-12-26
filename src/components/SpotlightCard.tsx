import { useRef, useState, type MouseEvent, type ReactNode } from 'react'

interface SpotlightCardProps {
  children: ReactNode
  className?: string
  featured?: boolean
}

/**
 * Subtle desktop-only radial spotlight reflection tracking pointer position.
 * Gracefully renders as a crisp tactile surface card on touch devices.
 */
export function SpotlightCard({ children, className = '', featured = false }: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [coords, setCoords] = useState({ x: 0, y: 0, opacity: 0 })

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      opacity: 1,
    })
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={() => setCoords((prev) => ({ ...prev, opacity: 0 }))}
      className={`relative overflow-hidden ${featured ? 'surface-featured' : 'surface-card'} ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-[inherit] transition-opacity duration-300"
        style={{
          opacity: coords.opacity,
          background: `radial-gradient(420px circle at ${coords.x}px ${coords.y}px, var(--spotlight-color), transparent 55%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  )
}
