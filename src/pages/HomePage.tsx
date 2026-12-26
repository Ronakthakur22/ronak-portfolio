import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { ProofStrip } from '../components/ProofStrip'
import { AboutSection } from '../sections/AboutSection'
import { AchievementsSection } from '../sections/AchievementsSection'
import { ContactSection } from '../sections/ContactSection'
import { ExperienceSection } from '../sections/ExperienceSection'
import { HeroSection } from '../sections/HeroSection'
import { LabsSection } from '../sections/LabsSection'
import { ProjectsSection } from '../sections/ProjectsSection'
import { ResumeSection } from '../sections/ResumeSection'
import { ThinkingSection } from '../sections/ThinkingSection'

interface HomePageProps {
  motionOn: boolean
  onOpenBrief: () => void
}

export function HomePage({ motionOn, onOpenBrief }: HomePageProps) {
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
      <HeroSection motionOn={motionOn} onOpenBrief={onOpenBrief} />
      <ProofStrip />
      <AboutSection motionOn={motionOn} onOpenBrief={onOpenBrief} />
      <ProjectsSection />
      <ThinkingSection />
      <AchievementsSection motionOn={motionOn} />
      <LabsSection />
      <ExperienceSection />
      <ResumeSection />
      <ContactSection />
    </main>
  )
}
