import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { AboutSection } from '../sections/AboutSection'
import { AchievementsSection } from '../sections/AchievementsSection'
import { ContactSection } from '../sections/ContactSection'
import { ExperienceSection } from '../sections/ExperienceSection'
import { HeroSection } from '../sections/HeroSection'
import { ProjectsSection } from '../sections/ProjectsSection'
import { ResumeSection } from '../sections/ResumeSection'
import { SkillsSection } from '../sections/SkillsSection'
import { TerminalSection } from '../sections/TerminalSection'

export function HomePage() {
  const { hash } = useLocation()

  useEffect(() => {
    document.title = 'Ronak Thakur — Aspiring AI Security Engineer & CS Student'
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
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <TerminalSection />
      <ExperienceSection />
      <AchievementsSection />
      <ResumeSection />
      <ContactSection />
    </main>
  )
}
