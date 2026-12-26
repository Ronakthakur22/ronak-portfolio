import { motion } from 'framer-motion'
import { Calendar, Compass, GraduationCap } from 'lucide-react'
import { SectionHeading } from '../components/SectionHeading'
import { PROFILE } from '../data/profile'
import { EASE_PREMIUM, VIEWPORT_ONCE } from '../styles/motion'

const INFO_CARDS = [
  {
    icon: GraduationCap,
    label: 'Education',
    value: `${PROFILE.education.shortDegree} – ${PROFILE.education.shortInstitution}`,
    meta: PROFILE.education.institution,
  },
  {
    icon: Calendar,
    label: 'Graduation',
    value: PROFILE.education.graduationYear,
    meta: `Enrolled ${PROFILE.education.period}`,
  },
  {
    icon: Compass,
    label: 'Interests',
    value: 'Software Engineering, Cybersecurity, AI Security',
    meta: 'Also exploring ML & Network Security',
  },
]

export function AboutSection() {
  return (
    <section id="about" className="section-divider py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <SectionHeading index="01" eyebrow="About" title="Beyond the Code." />

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.55, delay: 0.08, ease: EASE_PREMIUM }}
              className="mt-7 space-y-4 text-[1.01rem] leading-[1.78] text-[var(--ink-secondary)]"
            >
              <p>
                I&apos;m a Computer Science Engineering undergraduate at{' '}
                <strong className="font-semibold text-[var(--ink)]">
                  Jaypee Institute of Information Technology (JIIT), Noida
                </strong>
                . My coursework and self-study center on building reliable foundations in C, C++,
                Python, data structures, and object-oriented design.
              </p>
              <p>
                I prefer learning by building real software end-to-end. Starting from a terminal
                banking system in C++, I moved toward full-stack applications with normalized
                databases and access control, and then into network intrusion detection where
                systems programming meets machine learning.
              </p>
              <p>
                Long term, I am working toward becoming an{' '}
                <strong className="font-semibold text-[var(--ink)]">AI Security Engineer</strong> —
                someone who understands both how intelligent systems behave and how attackers probe
                applications, APIs, and networks. Every project I publish documents what actually
                works, what was tested, and where the current limitations still live.
              </p>
            </motion.div>
          </div>

          <div className="flex flex-col justify-center gap-4 lg:col-span-5">
            {INFO_CARDS.map((card, idx) => {
              const Icon = card.icon
              return (
                <motion.div
                  key={card.label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{ duration: 0.45, delay: idx * 0.08, ease: EASE_PREMIUM }}
                  className="surface-card rounded-2xl p-5"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                      <Icon className="h-[18px] w-[18px]" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-mono text-[11px] font-medium tracking-[0.12em] uppercase text-[var(--ink-muted)]">
                        {card.label}
                      </p>
                      <p className="mt-1 text-[15px] font-semibold tracking-[-0.01em] text-[var(--ink)]">
                        {card.value}
                      </p>
                      <p className="mt-0.5 text-xs text-[var(--ink-muted)]">{card.meta}</p>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
