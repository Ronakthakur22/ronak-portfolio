import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { ProofStrip } from '../components/ProofStrip'
import type { ThemeMode } from '../hooks/useTheme'
import { AboutSection } from '../sections/AboutSection'
import { ContactSection } from '../sections/ContactSection'
import { ExperienceSection } from '../sections/ExperienceSection'
import { HeroSection } from '../sections/HeroSection'
import { ProjectsSection } from '../sections/ProjectsSection'
import { ResumeSection } from '../sections/ResumeSection'
import { SkillsSection } from '../sections/SkillsSection'

interface HomePageProps {
  theme: ThemeMode
}

export function HomePage({ theme }: HomePageProps) {
  const { hash } = useLocation()

  useEffect(() => {
    document.title = 'Ronak Thakur — Software Developer & AI Security Student'
    if (hash) {
      const targetId = hash.replace('#', '')
      const timer = window.setTimeout(() => {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 60)
      return () => window.clearTimeout(timer)
    }
  }, [hash])

  return (
    <main id="main-content">
      <HeroSection theme={theme} />
      <ProofStrip />
      <AboutSection theme={theme} />
      <ProjectsSection />
      <SkillsSection />
      <ExperienceSection />
      <ResumeSection />
      <ContactSection />
    </main>
  )
}
