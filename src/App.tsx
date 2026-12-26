import { MotionConfig } from 'framer-motion'
import Lenis from 'lenis'
import { useEffect, useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { CommandPalette } from './components/CommandPalette'
import { Footer } from './components/Footer'
import { KeyboardShortcutsModal } from './components/KeyboardShortcutsModal'
import { MotionToggle } from './components/MotionToggle'
import { Navbar } from './components/Navbar'
import { RecruiterBriefModal } from './components/RecruiterBriefModal'
import { ScrollProgress } from './components/ScrollProgress'
import { ToastProvider } from './components/ToastProvider'
import { useMotionPref } from './hooks/useMotionPref'
import { useToast } from './hooks/useToast'
import { HomePage } from './pages/HomePage'
import { NotFoundPage } from './pages/NotFoundPage'
import { ProjectDetailPage } from './pages/ProjectDetailPage'

function AppShell() {
  const { motionOn, toggleMotion } = useMotionPref()
  const { showToast } = useToast()
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [briefOpen, setBriefOpen] = useState(false)
  const [shortcutsOpen, setShortcutsOpen] = useState(false)

  // Smooth scrolling via Lenis when MOTION ON (disabled cleanly when MOTION OFF)
  useEffect(() => {
    if (!motionOn) return
    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
    })
    let rafId = 0
    const raf = (time: number) => {
      lenis.raf(time)
      rafId = window.requestAnimationFrame(raf)
    }
    rafId = window.requestAnimationFrame(raf)
    return () => {
      window.cancelAnimationFrame(rafId)
      lenis.destroy()
    }
  }, [motionOn])

  const handleToggleMotion = () => {
    const next = !motionOn
    toggleMotion()
    showToast(next ? 'Motion & smooth scroll enabled' : 'Reduced motion enabled', 'info')
  }

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null
      const inField =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.tagName === 'SELECT' ||
        target?.isContentEditable

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setPaletteOpen((prev) => !prev)
        return
      }
      if (inField || e.metaKey || e.ctrlKey || e.altKey) return
      const key = e.key.toLowerCase()
      if (key === 'b') {
        setBriefOpen((prev) => !prev)
      } else if (key === 'm') {
        handleToggleMotion()
      } else if (e.key === '?') {
        setShortcutsOpen((prev) => !prev)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  })

  return (
    <MotionConfig reducedMotion={motionOn ? 'user' : 'always'}>
      <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)]">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        <ScrollProgress />
        <Navbar
          onOpenPalette={() => setPaletteOpen(true)}
          onOpenBrief={() => setBriefOpen(true)}
        />

        <Routes>
          <Route
            path="/"
            element={<HomePage motionOn={motionOn} onOpenBrief={() => setBriefOpen(true)} />}
          />
          <Route path="/projects/:slug" element={<ProjectDetailPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>

        <Footer />
        <MotionToggle motionOn={motionOn} onToggle={handleToggleMotion} />

        <CommandPalette
          open={paletteOpen}
          onClose={() => setPaletteOpen(false)}
          onOpenBrief={() => setBriefOpen(true)}
          onToggleMode={handleToggleMotion}
        />
        <RecruiterBriefModal open={briefOpen} onClose={() => setBriefOpen(false)} />
        <KeyboardShortcutsModal open={shortcutsOpen} onClose={() => setShortcutsOpen(false)} />
      </div>
    </MotionConfig>
  )
}

export function App() {
  return (
    <ToastProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <AppShell />
      </BrowserRouter>
    </ToastProvider>
  )
}

export default App
