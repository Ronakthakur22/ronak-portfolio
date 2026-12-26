import { motion } from 'framer-motion'
import { SectionHeading } from '../components/SectionHeading'
import { SecurityLab } from '../components/SecurityLab'
import { EASE_PREMIUM, VIEWPORT_ONCE } from '../styles/motion'

export function SecurityLabSection() {
  return (
    <section id="security-lab" className="section-divider py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <SectionHeading
            index="03.8"
            eyebrow="Interactive AI Security Lab"
            title="Try Breaking My Guardrail."
            description="A live browser simulation modeled on HostelHub AI Secure's defense pipeline — test prompt injections, PII masking, and even try a documented bypass to see real rule-based blind spots."
          />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.5, ease: EASE_PREMIUM }}
          className="mt-10"
        >
          <SecurityLab />
        </motion.div>
      </div>
    </section>
  )
}
