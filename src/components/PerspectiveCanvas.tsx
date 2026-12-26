import { useEffect, useRef } from 'react'
import type { ThemeMode } from '../hooks/useTheme'

interface PerspectiveCanvasProps {
  theme: ThemeMode
  className?: string
}

/**
 * Calm, editorial wave dot-matrix canvas that adapts to Dark Noir and Light Paper themes.
 */
export function PerspectiveCanvas({
  theme,
  className = 'h-[240px] w-full sm:h-[290px]',
}: PerspectiveCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const isLight = theme === 'light'
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let rafId = 0
    let disposed = false

    const draw = (t: number) => {
      if (disposed) return
      const w = canvas.clientWidth || 500
      const h = canvas.clientHeight || 260
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr)
        canvas.height = Math.round(h * dpr)
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, w, h)

      const time = reducedMotion ? 0.65 : t * 0.001
      const cols = Math.floor(w / 18)
      const rows = Math.floor(h / 18)

      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const nx = x / Math.max(1, cols - 1)
          const ny = y / Math.max(1, rows - 1)
          const wave = Math.sin(nx * 5.8 + time) * Math.cos(ny * 4.2 - time * 0.65)
          const px = (x + 0.5) * (w / cols)
          const py = (y + 0.5) * (h / rows) + wave * 5
          const r = Math.max(0.8, 1.7 + wave * 1.1)
          const highlight = wave > 0.65

          if (isLight) {
            ctx.fillStyle = highlight
              ? `rgba(200, 75, 23, ${0.48 + wave * 0.35})`
              : `rgba(17, 17, 16, ${0.12 + (wave + 1) * 0.14})`
          } else {
            ctx.fillStyle = highlight
              ? `rgba(255, 140, 89, ${0.42 + wave * 0.45})`
              : `rgba(241, 238, 232, ${0.11 + (wave + 1) * 0.16})`
          }

          ctx.beginPath()
          ctx.arc(px, py, r, 0, Math.PI * 2)
          ctx.fill()
        }
      }

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(draw)
      }
    }

    draw(0)
    return () => {
      disposed = true
      window.cancelAnimationFrame(rafId)
    }
  }, [theme])

  return (
    <canvas
      ref={canvasRef}
      aria-label="Minimalist generative wave visualization"
      className={className}
    />
  )
}
