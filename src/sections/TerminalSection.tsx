import { motion } from 'framer-motion'
import { InteractiveTerminal } from '../components/InteractiveTerminal'
import { SectionHeading } from '../components/SectionHeading'
import { EASE_PREMIUM, VIEWPORT_ONCE } from '../styles/motion'

export function TerminalSection() {
  return (
    <section id="terminal" className="section-divider py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading
              index="03.5"
              eyebrow="Quick Shell"
              title="Explore via Terminal."
              description="Prefer a keyboard? Run commands to inspect my profile, stack, repositories, coding links, and resume path."
            />
            <p className="mt-4 font-mono text-xs text-[var(--ink-muted)]">
              Tip: Press <kbd className="rounded border border-[var(--line)] bg-[var(--surface)] px-1.5 py-0.5 text-[10.5px] text-[var(--ink)]">Ctrl K</kbd> or{' '}
              <kbd className="rounded border border-[var(--line)] bg-[var(--surface)] px-1.5 py-0.5 text-[10.5px] text-[var(--ink)]">⌘ K</kbd> anywhere for quick navigation.
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.5, ease: EASE_PREMIUM }}
            className="lg:col-span-8"
          >
            <InteractiveTerminal />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
