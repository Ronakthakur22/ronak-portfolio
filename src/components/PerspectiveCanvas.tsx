import { useEffect, useRef } from 'react'

export type PatternMode = 'STRUCTURE' | 'RIPPLES' | 'CONSTELLATION'

interface PerspectiveCanvasProps {
  pattern: PatternMode
  motionOn: boolean
  className?: string
}

/**
 * Interactive generative dot-matrix canvas matching the reference portfolio's
 * STRUCTURE / RIPPLES / CONSTELLATION discipline visualizers.
 */
export function PerspectiveCanvas({
  pattern,
  motionOn,
  className = 'h-[260px] w-full sm:h-[320px]',
}: PerspectiveCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let rafId = 0
    let disposed = false

    const draw = (t: number) => {
      if (disposed) return
      const w = canvas.clientWidth || 560
      const h = canvas.clientHeight || 300
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr)
        canvas.height = Math.round(h * dpr)
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, w, h)

      const time = motionOn ? t * 0.0012 : 0.65

      if (pattern === 'STRUCTURE') {
        const cols = Math.floor(w / 18)
        const rows = Math.floor(h / 18)
        for (let y = 0; y < rows; y++) {
          for (let x = 0; x < cols; x++) {
            const nx = x / Math.max(1, cols - 1)
            const ny = y / Math.max(1, rows - 1)
            const wave = Math.sin(nx * 6 + time) * Math.cos(ny * 4.5 - time * 0.7)
            const px = (x + 0.5) * (w / cols)
            const py = (y + 0.5) * (h / rows) + wave * 6
            const r = Math.max(0.8, 1.8 + wave * 1.15)
            const highlight = wave > 0.68
            ctx.fillStyle = highlight
              ? `rgba(255, 140, 89, ${0.42 + wave * 0.45})`
              : `rgba(241, 238, 232, ${0.12 + (wave + 1) * 0.16})`
            ctx.beginPath()
            ctx.arc(px, py, r, 0, Math.PI * 2)
            ctx.fill()
          }
        }
      } else if (pattern === 'RIPPLES') {
        const cx = w / 2
        const cy = h / 2
        const rings = 11
        const maxR = Math.min(w, h) * 0.46
        for (let i = 1; i <= rings; i++) {
          const baseR = (i / rings) * maxR
          const count = 10 + i * 5
          const pulse = Math.sin(time * 1.8 - i * 0.65)
          for (let j = 0; j < count; j++) {
            const angle = (j / count) * Math.PI * 2 + (i % 2 === 0 ? time * 0.08 : -time * 0.05)
            const px = cx + Math.cos(angle) * (baseR + pulse * 4)
            const py = cy + Math.sin(angle) * (baseR + pulse * 4)
            const r = Math.max(0.7, 1.6 + pulse * 0.8)
            ctx.fillStyle =
              i === rings - 3 || pulse > 0.75
                ? `rgba(255, 140, 89, ${0.4 + Math.max(0, pulse) * 0.5})`
                : `rgba(241, 238, 232, ${0.18 + (1 - i / rings) * 0.25})`
            ctx.beginPath()
            ctx.arc(px, py, r, 0, Math.PI * 2)
            ctx.fill()
          }
        }
      } else {
        // CONSTELLATION
        const nodes = 38
        const pts: Array<{ x: number; y: number; accent: boolean }> = []
        for (let i = 0; i < nodes; i++) {
          const seed = i * 2.39996
          const px =
            w * 0.5 + Math.cos(seed + Math.sin(time * 0.5 + i) * 0.14) * (w * 0.12 + (i / nodes) * w * 0.34)
          const py =
            h * 0.5 + Math.sin(seed + Math.cos(time * 0.45 + i * 0.7) * 0.14) * (h * 0.12 + (i / nodes) * h * 0.34)
          pts.push({ x: px, y: py, accent: i % 6 === 0 })
        }
        ctx.lineWidth = 0.75
        for (let i = 0; i < pts.length; i++) {
          for (let j = i + 1; j < pts.length; j++) {
            const dx = pts[i].x - pts[j].x
            const dy = pts[i].y - pts[j].y
            const dist = Math.hypot(dx, dy)
            if (dist < 88) {
              ctx.strokeStyle =
                pts[i].accent || pts[j].accent
                  ? `rgba(255, 140, 89, ${(1 - dist / 88) * 0.38})`
                  : `rgba(241, 238, 232, ${(1 - dist / 88) * 0.16})`
              ctx.beginPath()
              ctx.moveTo(pts[i].x, pts[i].y)
              ctx.lineTo(pts[j].x, pts[j].y)
              ctx.stroke()
            }
          }
        }
        for (const pt of pts) {
          ctx.fillStyle = pt.accent ? 'rgba(255, 140, 89, 0.92)' : 'rgba(241, 238, 232, 0.75)'
          ctx.beginPath()
          ctx.arc(pt.x, pt.y, pt.accent ? 2.6 : 1.7, 0, Math.PI * 2)
          ctx.fill()
        }
      }

      if (motionOn) {
        rafId = window.requestAnimationFrame(draw)
      }
    }

    draw(0)
    return () => {
      disposed = true
      window.cancelAnimationFrame(rafId)
    }
  }, [pattern, motionOn])

  return (
    <canvas
      ref={canvasRef}
      aria-label={`${pattern.toLowerCase()} generative visualization`}
      className={className}
    />
  )
}
