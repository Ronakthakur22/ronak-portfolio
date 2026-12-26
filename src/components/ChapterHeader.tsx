interface ChapterHeaderProps {
  index: string
  label: string
  rightMeta: string
}

export function ChapterHeader({ index, label, rightMeta }: ChapterHeaderProps) {
  return (
    <div className="chapter-rule flex flex-wrap items-center justify-between gap-3 pt-6 pb-12 sm:pb-16">
      <div className="mono-label inline-flex items-center gap-2.5 text-[var(--ink-secondary)]">
        <span className="inline-block h-[6px] w-[6px] bg-[var(--accent)]" aria-hidden="true" />
        <span>
          {index} / {label}
        </span>
      </div>
      <span className="mono-label text-[var(--muted)]">{rightMeta}</span>
    </div>
  )
}
