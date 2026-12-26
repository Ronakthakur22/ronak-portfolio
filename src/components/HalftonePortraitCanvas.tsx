import { useEffect, useRef, useState } from 'react'
import { PROFILE } from '../data/profile'
import type { ThemeMode } from '../hooks/useTheme'

interface HalftonePortraitCanvasProps {
  theme: ThemeMode
}

/**
 * Renders Ronak's /profile.jpg as an editorial monochrome halftone stipple
 * portrait that adapts seamlessly between Dark Noir and Light Paper themes.
 */
export function HalftonePortraitCanvas({ theme }: HalftonePortraitCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [fallback, setFallback] = useState(false)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) {
      setFallback(true)
      return
    }

    const isLight = theme === 'light'
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.src = PROFILE.photoPath

    let rafId = 0
    let targetX = 0
    let targetY = 0
    let curX = 0
    let curY = 0
    let disposed = false

    const renderFrame = (time: number) => {
      if (disposed || !img.complete || img.naturalWidth === 0) return

      const w = canvas.clientWidth || 400
      const h = canvas.clientHeight || 400
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr)
        canvas.height = Math.round(h * dpr)
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, w, h)

      curX += (targetX - curX) * 0.08
      curY += (targetY - curY) * 0.08

      const gridStep = w < 360 ? 5.6 : 6.2
      const cols = Math.floor(w / gridStep)
      const rows = Math.floor(h / gridStep)

      const off = document.createElement('canvas')
      off.width = cols
      off.height = rows
      const offCtx = off.getContext('2d')
      if (!offCtx) return

      offCtx.fillStyle = '#000'
      offCtx.fillRect(0, 0, cols, rows)
      const imgRatio = img.naturalWidth / img.naturalHeight
      const boxRatio = cols / rows
      let dw = cols
      let dh = rows
      if (imgRatio > boxRatio) {
        dw = rows * imgRatio
      } else {
        dh = cols / imgRatio
      }
      offCtx.drawImage(img, (cols - dw) / 2, (rows - dh) * 0.14, dw, dh)
      const pixels = offCtx.getImageData(0, 0, cols, rows).data

      // Subtle warm copper ambient halo along right profile
      const glow = ctx.createRadialGradient(
        w * 0.66 + curX * 6,
        h * 0.34 + curY * 5,
        w * 0.04,
        w * 0.62 + curX * 6,
        h * 0.38 + curY * 5,
        w * 0.44,
      )
      if (isLight) {
        glow.addColorStop(0, 'rgba(200, 75, 23, 0.14)')
        glow.addColorStop(0.5, 'rgba(200, 75, 23, 0.04)')
        glow.addColorStop(1, 'rgba(247, 245, 240, 0)')
      } else {
        glow.addColorStop(0, 'rgba(255, 140, 89, 0.22)')
        glow.addColorStop(0.45, 'rgba(255, 110, 50, 0.06)')
        glow.addColorStop(1, 'rgba(3, 3, 3, 0)')
      }
      ctx.fillStyle = glow
      ctx.fillRect(0, 0, w, h)

      const drift = reducedMotion ? 0 : Math.sin(time * 0.00085) * 0.05

      for (let y = 0; y < rows; y++) {
        const vFade = y > rows * 0.6 ? Math.max(0, 1 - (y - rows * 0.6) / (rows * 0.34)) : 1
        const topFade = y < rows * 0.06 ? y / (rows * 0.06) : 1
        for (let x = 0; x < cols; x++) {
          const idx = (y * cols + x) * 4
          const lum =
            (0.299 * pixels[idx] + 0.587 * pixels[idx + 1] + 0.114 * pixels[idx + 2]) / 255
          if (lum < 0.05) continue

          const boosted = Math.min(1, Math.pow(lum, 0.9) * 1.16)
          const diag = (x + y * 0.85) % 4
          const scanMod = x < cols * 0.48 && diag < 1.3 ? 0.72 : 1
          const px = x * gridStep + gridStep / 2 + curX * 5
          const py = y * gridStep + gridStep / 2 + curY * 3.5
          const radius = Math.max(0.45, boosted * gridStep * 0.46 * scanMod)

          const rimZone = x > cols * 0.57 && lum > 0.08 && lum < 0.62
          const nextIdx = x + 3 < cols ? (y * cols + (x + 3)) * 4 : idx
          const nextLum =
            (0.299 * pixels[nextIdx] + 0.587 * pixels[nextIdx + 1] + 0.114 * pixels[nextIdx + 2]) /
            255
          const isEdge = rimZone && nextLum < lum - 0.12

          const alpha = Math.min(0.95, boosted * vFade * topFade * (0.9 + drift))
          if (isLight) {
            ctx.fillStyle = isEdge
              ? `rgba(200, 75, 23, ${Math.min(0.9, alpha)})`
              : `rgba(22, 21, 19, ${Math.min(0.88, alpha * 0.92)})`
          } else if (isEdge) {
            ctx.fillStyle = `rgba(255, 140, 89, ${Math.min(0.95, alpha * 1.15)})`
          } else if (x > cols * 0.68 && lum > 0.15) {
            ctx.fillStyle = `rgba(255, ${Math.round(188 + boosted * 48)}, ${Math.round(
              150 + boosted * 70,
            )}, ${alpha})`
          } else {
            ctx.fillStyle = `rgba(241, 238, 232, ${alpha})`
          }

          ctx.beginPath()
          ctx.arc(px, py, radius, 0, Math.PI * 2)
          ctx.fill()
        }
      }

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(drawIfMounted)
      }
    }

    const drawIfMounted = (t: number) => {
      if (!disposed) renderFrame(t)
    }

    const onMove = (e: MouseEvent) => {
      targetX = (e.clientX / window.innerWidth - 0.5) * 1.4
      targetY = (e.clientY / window.innerHeight - 0.5) * 1.1
    }

    img.onload = () => {
      if (disposed) return
      renderFrame(0)
      if (!reducedMotion) {
        window.addEventListener('mousemove', onMove, { passive: true })
      }
    }
    img.onerror = () => {
      if (!disposed) setFallback(true)
    }

    return () => {
      disposed = true
      window.cancelAnimationFrame(rafId)
      window.removeEventListener('mousemove', onMove)
    }
  }, [theme])

  if (fallback) {
    return (
      <img
        src={PROFILE.photoPath}
        alt={PROFILE.name}
        className="h-[280px] w-[280px] rounded-full object-cover object-top grayscale contrast-125 sm:h-[360px] sm:w-[360px]"
        style={{
          maskImage: 'radial-gradient(circle at 50% 42%, black 52%, transparent 80%)',
          WebkitMaskImage: 'radial-gradient(circle at 50% 42%, black 52%, transparent 80%)',
        }}
      />
    )
  }

  return (
    <canvas
      ref={canvasRef}
      aria-label={`${PROFILE.name} monochrome halftone portrait`}
      className="h-[280px] w-[280px] max-w-full sm:h-[365px] sm:w-[365px] lg:h-[405px] lg:w-[405px]"
    />
  )
}
