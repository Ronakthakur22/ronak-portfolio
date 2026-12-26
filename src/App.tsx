import { MotionConfig } from 'framer-motion'
import { useEffect, useState } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { BackToTop } from './components/BackToTop'
import { CommandPalette } from './components/CommandPalette'
import { CustomCursor } from './components/CustomCursor'
import { Footer } from './components/Footer'
import { KeyboardShortcutsModal } from './components/KeyboardShortcutsModal'
import { Navbar } from './components/Navbar'
import { PageLoader } from './components/PageLoader'
import { RecruiterBriefModal } from './components/RecruiterBriefModal'
import { ScrollProgress } from './components/ScrollProgress'
import { ToastProvider } from './components/ToastProvider'
import { useActiveSection } from './hooks/useActiveSection'
import { usePortfolioMode } from './hooks/usePortfolioMode'
import { useTheme } from './hooks/useTheme'
import { useToast } from './hooks/useToast'
import { HomePage } from './pages/HomePage'
import { NotFoundPage } from './pages/NotFoundPage'
import { ProjectDetailPage } from './pages/ProjectDetailPage'

function AppShell() {
  const { theme, toggleTheme } = useTheme()
  const { mode, toggleMode } = usePortfolioMode()
  const { showToast } = useToast()
  const location = useLocation()
  const isHome = location.pathname === '/'
  const activeSection = useActiveSection(isHome)
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [briefOpen, setBriefOpen] = useState(false)
  const [shortcutsOpen, setShortcutsOpen] = useState(false)

  const handleToggleTheme = () => {
    const next = theme === 'light' ? 'dark' : 'light'
    toggleTheme()
    showToast(`Switched to ${next === 'dark' ? 'Dark' : 'Light'} Mode`, 'info')
  }

  const handleToggleMode = () => {
    const next = mode === 'recruiter' ? 'engineer' : 'recruiter'
    toggleMode()
    showToast(
      next === 'engineer'
        ? 'Engineer View: showing module paths & technical hints'
        : 'Recruiter View: streamlined overview enabled',
      'info',
    )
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
      if (key === 't') {
        handleToggleTheme()
      } else if (key === 'm') {
        handleToggleMode()
      } else if (key === 'b') {
        setBriefOpen((prev) => !prev)
      } else if (e.key === '?') {
        setShortcutsOpen((prev) => !prev)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  })

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)]">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <PageLoader />
      <ScrollProgress />
      <CustomCursor />

      <Navbar
        theme={theme}
        onToggleTheme={handleToggleTheme}
        mode={mode}
        onToggleMode={handleToggleMode}
        activeSection={activeSection}
        onOpenPalette={() => setPaletteOpen(true)}
        onOpenShortcuts={() => setShortcutsOpen(true)}
        onOpenBrief={() => setBriefOpen(true)}
      />

      <Routes>
        <Route
          path="/"
          element={<HomePage mode={mode} onOpenBrief={() => setBriefOpen(true)} />}
        />
        <Route path="/projects/:slug" element={<ProjectDetailPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>

      <Footer />
      <BackToTop />

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onOpenBrief={() => setBriefOpen(true)}
        onToggleMode={handleToggleMode}
      />

      <RecruiterBriefModal open={briefOpen} onClose={() => setBriefOpen(false)} />
      <KeyboardShortcutsModal open={shortcutsOpen} onClose={() => setShortcutsOpen(false)} />
    </div>
  )
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ToastProvider>
        <BrowserRouter basename={import.meta.env.BASE_URL}>
          <AppShell />
        </BrowserRouter>
      </ToastProvider>
    </MotionConfig>
  )
}

export default App
