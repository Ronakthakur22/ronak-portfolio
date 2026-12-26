import { motion } from 'framer-motion'
import { fadeUp, VIEWPORT_ONCE } from '../styles/motion'

interface SectionHeadingProps {
  index: string
  eyebrow: string
  title: string
  description?: string
  align?: 'left' | 'center'
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  align = 'left',
}: SectionHeadingProps) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      className={align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}
    >
      <div
        className={`mb-3 inline-flex items-center gap-2.5 font-mono text-xs font-medium tracking-[0.14em] uppercase text-[var(--accent)] ${
          align === 'center' ? 'justify-center' : ''
        }`}
      >
        <span>{index}</span>
        <span className="h-px w-5 bg-[var(--accent)]/40" aria-hidden="true" />
        <span className="text-[var(--ink-muted)]">{eyebrow}</span>
      </div>
      <h2 className="text-3xl font-bold tracking-[-0.03em] text-[var(--ink)] sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-[var(--ink-muted)] sm:text-[1.0625rem]">
          {description}
        </p>
      )}
    </motion.div>
  )
}
