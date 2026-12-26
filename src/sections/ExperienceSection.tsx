import { ChapterHeader } from '../components/ChapterHeader'
import { TIMELINE_ENTRIES } from '../data/timeline'

export function ExperienceSection() {
  return (
    <section id="journey" className="bg-[var(--bg)] pb-24 sm:pb-32">
      <div className="container-noir">
        <ChapterHeader
          index="INTERLUDE"
          label="STILL BECOMING"
          rightMeta="A JOURNEY IN MOTION"
        />

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <h2 className="serif-title text-[clamp(3rem,5.5vw,5rem)] text-[var(--ink)] lg:sticky lg:top-28">
              Started with code.
              <br />
              <em className="font-normal italic">Kept asking why.</em>
            </h2>
          </div>

          <div className="relative lg:col-span-7">
            <span
              aria-hidden="true"
              className="absolute top-3 bottom-3 left-[5px] w-px bg-[var(--line)]"
            />
            <div className="space-y-12">
              {TIMELINE_ENTRIES.map((entry) => {
                const isFuture = entry.kind === 'future'
                const isCurrent = entry.kind === 'education'
                return (
                  <article key={entry.id} className="relative pl-9">
                    <span
                      aria-hidden="true"
                      className={`absolute top-2 left-0 h-[11px] w-[11px] rounded-full border ${
                        isCurrent
                          ? 'border-[var(--accent)] bg-[var(--accent)]'
                          : isFuture
                            ? 'border-[var(--line-strong)] bg-[var(--bg)]'
                            : 'border-[var(--ink)] bg-[var(--ink)]'
                      }`}
                    />
                    <div className="flex flex-wrap items-center gap-3">
                      <span
                        className={`mono-label ${
                          isCurrent ? 'text-[var(--accent)]' : 'text-[var(--muted)]'
                        }`}
                      >
                        {entry.period}
                      </span>
                      <span className="mono-label text-[var(--muted)]">/ {entry.statusLabel}</span>
                    </div>
                    <h3 className="serif-title mt-2 text-3xl text-[var(--ink)] sm:text-[2.2rem]">
                      {entry.title}
                    </h3>
                    <p className="mt-1 text-sm text-[var(--ink-secondary)]">{entry.organization}</p>
                    <p className="mt-3 max-w-xl text-sm leading-[1.78] text-[var(--muted)]">
                      {entry.description}
                    </p>
                  </article>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
