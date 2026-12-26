import { useState } from 'react'
import { ChapterHeader } from '../components/ChapterHeader'
import { InteractiveTerminal } from '../components/InteractiveTerminal'
import { SecurityLab } from '../components/SecurityLab'

export function LabsSection() {
  const [tab, setTab] = useState<'guardrail' | 'terminal'>('guardrail')

  return (
    <section id="labs" className="bg-[var(--bg)] pb-24 sm:pb-32">
      <div className="container-noir">
        <ChapterHeader
          index="05"
          label="INTERACTIVE LABS"
          rightMeta="TESTABLE. LOCAL. ZERO FLUFF."
        />

        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <h2 className="serif-title text-[clamp(3rem,5.8vw,5.2rem)] text-[var(--ink)]">
            Don&apos;t just read it.
            <br />
            <em className="font-normal italic">Try breaking it.</em>
          </h2>
          <p className="max-w-sm text-sm leading-relaxed text-[var(--ink-secondary)]">
            Play with the prompt-injection &amp; PII redaction pipeline from HostelHub AI Secure,
            or inspect my portfolio through a keyboard shell.
          </p>
        </div>

        {/* Exact reference ivory active filter pills */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Choose interactive lab">
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'guardrail'}
              onClick={() => setTab('guardrail')}
              className={`h-9 rounded-full border px-4 text-xs font-medium transition-colors ${
                tab === 'guardrail'
                  ? 'border-[var(--ink)] bg-[var(--ink)] text-[#030303]'
                  : 'border-[var(--line)] text-[var(--ink-secondary)] hover:border-[var(--line-strong)] hover:text-[var(--ink)]'
              }`}
            >
              AI Security Guardrail
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'terminal'}
              onClick={() => setTab('terminal')}
              className={`h-9 rounded-full border px-4 text-xs font-medium transition-colors ${
                tab === 'terminal'
                  ? 'border-[var(--ink)] bg-[var(--ink)] text-[#030303]'
                  : 'border-[var(--line)] text-[var(--ink-secondary)] hover:border-[var(--line-strong)] hover:text-[var(--ink)]'
              }`}
            >
              Interactive Terminal
            </button>
          </div>

          <span className="mono-label text-[var(--muted)]">
            {tab === 'guardrail' ? 'CLIENT-SIDE SIMULATION' : '09 SUPPORTED COMMANDS'}
          </span>
        </div>

        <div className="mt-8">
          {tab === 'guardrail' ? <SecurityLab /> : <InteractiveTerminal />}
        </div>
      </div>
    </section>
  )
}
