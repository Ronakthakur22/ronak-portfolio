import { Pause, Play } from 'lucide-react'

interface MotionToggleProps {
  motionOn: boolean
  onToggle: () => void
}

export function MotionToggle({ motionOn, onToggle }: MotionToggleProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={motionOn}
      title={motionOn ? 'Pause live animations and smooth scroll' : 'Enable live animations and smooth scroll'}
      className="mono-label fixed right-3.5 bottom-3.5 z-40 inline-flex h-8 items-center gap-1.5 rounded-[6px] border border-[var(--line)] bg-[#0e0e0ee8] px-2.5 text-[var(--ink-secondary)] backdrop-blur-md transition-colors hover:border-[var(--accent)] hover:text-[var(--ink)] sm:right-5 sm:bottom-5 sm:h-9 sm:gap-2 sm:px-3"
    >
      {motionOn ? (
        <Pause className="h-3 w-3 text-[var(--accent)]" />
      ) : (
        <Play className="h-3 w-3 text-[var(--muted)]" />
      )}
      <span>{motionOn ? 'MOTION ON' : 'MOTION OFF'}</span>
    </button>
  )
}
