import { ArrowDown, ArrowRight } from 'lucide-react'
import type { ArchitectureStage } from '../data/projects'

export function ArchitectureDiagram({ stages }: { stages: ArchitectureStage[] }) {
  return (
    <div className="flex flex-col gap-2 lg:flex-row lg:items-stretch lg:gap-1.5">
      {stages.map((stage, idx) => (
        <div key={stage.label} className="flex flex-1 flex-col items-stretch lg:flex-row lg:items-center">
          <div className="flex h-full flex-1 flex-col justify-between rounded-xl border border-[var(--line)] bg-[var(--surface)] p-4">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] font-semibold tracking-[0.12em] uppercase text-[var(--accent)]">
                  0{idx + 1}
                </span>
                {stage.tech && (
                  <span className="font-mono text-[10px] text-[var(--ink-muted)]">{stage.tech}</span>
                )}
              </div>
              <h4 className="mt-2 text-sm font-semibold tracking-[-0.01em] text-[var(--ink)]">
                {stage.label}
              </h4>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-muted)]">
                {stage.detail}
              </p>
            </div>
          </div>

          {idx < stages.length - 1 && (
            <div
              aria-hidden="true"
              className="flex shrink-0 items-center justify-center py-1 text-[var(--ink-muted)] lg:px-1 lg:py-0"
            >
              <ArrowDown className="h-3.5 w-3.5 lg:hidden" />
              <ArrowRight className="hidden h-3.5 w-3.5 lg:block" />
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
