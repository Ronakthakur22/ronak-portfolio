import { useEffect, useState } from 'react'
import { NAV_ITEMS, type NavSectionId } from '../data/profile'

export function useActiveSection(enabled = true): NavSectionId {
  const [active, setActive] = useState<NavSectionId>('home')

  useEffect(() => {
    if (!enabled) return

    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null,
    )

    if (sections.length === 0) return

    const handleScroll = () => {
      const scrollMarker = window.scrollY + 140
      let current: NavSectionId = 'home'
      for (const section of sections) {
        if (section.offsetTop <= scrollMarker) {
          current = section.id as NavSectionId
        }
      }
      // Snap to contact if near page bottom
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
        current = 'contact'
      }
      setActive(current)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
    }
  }, [enabled])

  return active
}
