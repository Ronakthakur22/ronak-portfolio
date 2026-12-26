import { motion } from 'framer-motion'
import { ShieldCheck, Terminal, UserRound } from 'lucide-react'
import { useState } from 'react'
import { PROFILE } from '../data/profile'
import { EASE_PREMIUM } from '../styles/motion'

/**
 * Editable profile portrait presentation paired with a subtle animated
 * network-connection and security telemetry visual.
 *
 * To use a real photo, place it at `/public/profile.jpg`.
 */
export function HeroVisual() {
  const [photoLoaded, setPhotoLoaded] = useState(false)
  const [photoFailed, setPhotoFailed] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.16, ease: EASE_PREMIUM }}
      className="relative mx-auto w-full max-w-[390px] lg:ml-auto lg:mr-0"
    >
      {/* Subtle animated network topology behind the portrait card */}
      <svg
        viewBox="0 0 420 460"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute -inset-6 h-[calc(100%+3rem)] w-[calc(100%+3rem)] text-[var(--accent)] opacity-45 dark:opacity-55"
      >
        {/* Soft orbital rings */}
        <circle cx="210" cy="215" r="188" stroke="currentColor" strokeOpacity="0.14" strokeDasharray="3 7" />
        <circle cx="210" cy="215" r="146" stroke="currentColor" strokeOpacity="0.1" />

        {/* Subtle network connection arcs */}
        <path d="M52 135 L118 82 L210 56" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1" />
        <path d="M368 148 L334 92 L262 66" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1" />
        <path d="M58 326 L112 378 L210 404" stroke="currentColor" strokeOpacity="0.2" strokeWidth="1" />
        <path d="M364 316 L318 372 L244 398" stroke="currentColor" strokeOpacity="0.2" strokeWidth="1" />

        {/* Traveling signal pulses */}
        <motion.circle
          cx="52"
          cy="135"
          r="2.6"
          fill="currentColor"
          animate={{ cx: [52, 118, 210], cy: [135, 82, 56], opacity: [0, 1, 0] }}
          transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.circle
          cx="364"
          cy="316"
          r="2.4"
          fill="currentColor"
          animate={{ cx: [364, 318, 244], cy: [316, 372, 398], opacity: [0, 0.9, 0] }}
          transition={{ duration: 5.4, repeat: Infinity, ease: 'easeInOut', delay: 1.6 }}
        />

        {/* Static anchor nodes */}
        <circle cx="52" cy="135" r="3" fill="var(--bg)" stroke="currentColor" strokeWidth="1.4" />
        <circle cx="118" cy="82" r="2.5" fill="currentColor" fillOpacity="0.6" />
        <circle cx="368" cy="148" r="3" fill="var(--bg)" stroke="currentColor" strokeWidth="1.4" />
        <circle cx="334" cy="92" r="2.5" fill="currentColor" fillOpacity="0.6" />
        <circle cx="58" cy="326" r="3" fill="var(--bg)" stroke="currentColor" strokeWidth="1.4" />
        <circle cx="364" cy="316" r="3" fill="var(--bg)" stroke="currentColor" strokeWidth="1.4" />
      </svg>

      {/* Main editorial portrait frame */}
      <div className="surface-card relative overflow-hidden rounded-[28px] p-3 shadow-[var(--shadow-md)]">
        <div
          className={`relative aspect-square w-full overflow-hidden rounded-[20px] border border-[var(--line)] ${
            photoLoaded ? 'bg-black' : 'bg-[var(--surface-subtle)]'
          }`}
        >
          {/* Attempts to load real photo from /public/profile.jpg */}
          {!photoFailed && (
            <img
              src={PROFILE.photoPath}
              alt={`${PROFILE.name} — portrait`}
              onLoad={() => setPhotoLoaded(true)}
              onError={() => setPhotoFailed(true)}
              className={`h-full w-full object-cover object-top transition-opacity duration-500 ${
                photoLoaded ? 'opacity-100' : 'opacity-0'
              }`}
            />
          )}

          {/* Clean editable studio placeholder when no photo file is added yet */}
          {(!photoLoaded || photoFailed) && (
            <div className="absolute inset-0 flex flex-col items-center justify-between p-6 text-center">
              <div className="flex w-full items-center justify-between font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--ink-muted)]">
                <span>ID // RT-2029</span>
                <span>JIIT NOIDA</span>
              </div>

              <div className="flex flex-col items-center">
                <div className="relative mb-5 flex h-28 w-28 items-center justify-center rounded-full border border-[var(--line-strong)] bg-[var(--surface)] shadow-[var(--shadow-sm)]">
                  <span
                    className="absolute inset-2 rounded-full border border-dashed border-[var(--accent)]/35"
                    aria-hidden="true"
                  />
                  <UserRound className="h-11 w-11 stroke-[1.35] text-[var(--ink-muted)]" />
                </div>
                <p className="text-lg font-bold tracking-[-0.03em] text-[var(--ink)]">
                  {PROFILE.name}
                </p>
                <p className="mt-1 font-mono text-[11px] text-[var(--accent)]">
                  {PROFILE.education.shortDegree} · Class of {PROFILE.education.graduationYear}
                </p>
              </div>

              <div className="w-full rounded-xl border border-dashed border-[var(--line-strong)] bg-[var(--surface)]/75 px-3 py-2 font-mono text-[10.5px] text-[var(--ink-muted)]">
                Photo placeholder · add <span className="text-[var(--ink)]">/public/profile.jpg</span>
              </div>
            </div>
          )}
        </div>

        {/* Clean compact caption bar below portrait */}
        <div className="mt-3 flex items-center justify-between px-2 pb-1">
          <div className="flex items-center gap-2 text-xs font-medium text-[var(--ink-secondary)]">
            <ShieldCheck className="h-3.5 w-3.5 text-[var(--accent)]" />
            <span>AI Security Focus</span>
          </div>
          <div className="flex items-center gap-1.5 font-mono text-[11px] text-[var(--ink-muted)]">
            <Terminal className="h-3.5 w-3.5" />
            <span>C++ · Python</span>
          </div>
        </div>
      </div>

      {/* Subtle corner availability readout card (clean, single accent, non-cliché) */}
      <div className="mt-4 flex items-center justify-between rounded-2xl border border-[var(--line)] bg-[var(--surface)]/95 px-4 py-3 shadow-[var(--shadow-xs)] backdrop-blur-sm">
        <div>
          <p className="font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--ink-muted)]">
            Verified LeetCode
          </p>
          <p className="mt-0.5 text-sm font-semibold tabular-nums text-[var(--ink)]">
            {PROFILE.leetcodeSnapshot.milestoneLabel} Problems Solved
          </p>
        </div>
        <div className="text-right">
          <p className="font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--ink-muted)]">
            Focus Track
          </p>
          <p className="mt-0.5 text-sm font-semibold text-[var(--accent)]">Systems &amp; Sec</p>
        </div>
      </div>
    </motion.div>
  )
}
