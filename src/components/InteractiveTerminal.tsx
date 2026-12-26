import { RotateCcw, Terminal as TerminalIcon } from 'lucide-react'
import { useRef, useState, type KeyboardEvent } from 'react'
import { PROFILE } from '../data/profile'
import { PROJECTS } from '../data/projects'
import { SKILL_CATEGORIES } from '../data/skills'

interface HistoryEntry {
  id: number
  command: string
  lines: string[]
  isError?: boolean
  links?: Array<{ label: string; href: string }>
}

const AVAILABLE_COMMANDS = [
  'help',
  'about',
  'skills',
  'projects',
  'github',
  'linkedin',
  'leetcode',
  'resume',
  'clear',
]

function evaluateCommand(raw: string): Omit<HistoryEntry, 'id' | 'command'> | 'CLEAR' {
  const cmd = raw.trim().toLowerCase()

  switch (cmd) {
    case 'clear':
      return 'CLEAR'
    case 'help':
      return {
        lines: [
          'Available commands:',
          '  about      — Quick introduction & education',
          '  skills     — Languages, web, CS fundamentals & tools',
          '  projects   — Verified repositories & links',
          '  github     — Open GitHub profile URL',
          '  linkedin   — Open LinkedIn profile URL',
          '  leetcode   — LeetCode progress & profile URL',
          '  resume     — Resume PDF path & link',
          '  clear      — Clear terminal output',
        ],
      }
    case 'about':
      return {
        lines: [
          `${PROFILE.name} — ${PROFILE.education.shortDegree}, ${PROFILE.education.shortInstitution}`,
          `Graduation: ${PROFILE.education.graduationYear} · Lives in: ${PROFILE.location} (College: ${PROFILE.collegeLocation})`,
          `Phone     : ${PROFILE.phone} · Email: ${PROFILE.contactEmail}`,
          'Direction : Software Development, Cybersecurity & AI Security',
          `Status    : ${PROFILE.availability}`,
        ],
      }
    case 'skills':
      return {
        lines: SKILL_CATEGORIES.map(
          (cat) => `${cat.title.padEnd(18, ' ')} : ${cat.skills.map((s) => s.name).join(', ')}`,
        ),
      }
    case 'projects':
      return {
        lines: PROJECTS.map(
          (p) => `[${p.order}] ${p.shortTitle.padEnd(14, ' ')} — ${p.subtitle}`,
        ),
        links: PROJECTS.map((p) => ({
          label: `Repo: ${p.shortTitle}`,
          href: p.githubUrl,
        })),
      }
    case 'github':
      return {
        lines: [`GitHub: ${PROFILE.profiles.github.handle}`],
        links: [{ label: PROFILE.profiles.github.url, href: PROFILE.profiles.github.url }],
      }
    case 'linkedin':
      return {
        lines: [`LinkedIn: ${PROFILE.profiles.linkedin.handle}`],
        links: [{ label: PROFILE.profiles.linkedin.url, href: PROFILE.profiles.linkedin.url }],
      }
    case 'leetcode':
      return {
        lines: [
          `LeetCode: ${PROFILE.profiles.leetcode.username}`,
          `Solved  : ${PROFILE.leetcodeSnapshot.milestoneLabel} problems (${PROFILE.leetcodeSnapshot.totalSolved} verified on ${PROFILE.leetcodeSnapshot.lastVerified}: ${PROFILE.leetcodeSnapshot.easy}E / ${PROFILE.leetcodeSnapshot.medium}M / ${PROFILE.leetcodeSnapshot.hard}H)`,
          `Badge   : ${PROFILE.leetcodeSnapshot.badges.join(', ')}`,
        ],
        links: [{ label: PROFILE.profiles.leetcode.url, href: PROFILE.profiles.leetcode.url }],
      }
    case 'resume':
      return {
        lines: [
          `Resume PDF: ${PROFILE.resumePdfPath}`,
          'Note: Replace /public/resume/Ronak_Thakur_Resume.pdf with your final PDF.',
        ],
        links: [{ label: 'Open Resume PDF', href: PROFILE.resumePdfPath }],
      }
    case '':
      return { lines: [] }
    default:
      return {
        lines: [`Command not found: "${raw}". Type "help" to list supported commands.`],
        isError: true,
      }
  }
}

export function InteractiveTerminal() {
  const [history, setHistory] = useState<HistoryEntry[]>([
    {
      id: 0,
      command: 'whoami',
      lines: [
        'ronak@jiit-noida — BTech CSE (2026–2029) · Aspiring AI Security Engineer',
        'Type "help" or click a command below to inspect verified portfolio details.',
      ],
    },
  ])
  const [input, setInput] = useState('')
  const [cmdHistory, setCmdHistory] = useState<string[]>([])
  const [historyIdx, setHistoryIdx] = useState<number>(-1)
  const scrollRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const runCommand = (raw: string) => {
    const trimmed = raw.trim()
    const result = evaluateCommand(trimmed)
    if (result === 'CLEAR') {
      setHistory([])
      setInput('')
      return
    }
    if (trimmed) {
      setCmdHistory((prev) => [...prev, trimmed])
    }
    setHistoryIdx(-1)
    setHistory((prev) => [
      ...prev,
      {
        id: Date.now() + Math.random(),
        command: trimmed || '',
        ...result,
      },
    ])
    setInput('')
    requestAnimationFrame(() => {
      if (scrollRef.current) {
        scrollRef.current.scrollTop = scrollRef.current.scrollHeight
      }
    })
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      runCommand(input)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      if (cmdHistory.length === 0) return
      const nextIdx = historyIdx === -1 ? cmdHistory.length - 1 : Math.max(0, historyIdx - 1)
      setHistoryIdx(nextIdx)
      setInput(cmdHistory[nextIdx])
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      if (historyIdx === -1) return
      const nextIdx = historyIdx + 1
      if (nextIdx >= cmdHistory.length) {
        setHistoryIdx(-1)
        setInput('')
      } else {
        setHistoryIdx(nextIdx)
        setInput(cmdHistory[nextIdx])
      }
    }
  }

  return (
    <div
      className="overflow-hidden rounded-2xl border border-[var(--terminal-border)] bg-[var(--terminal-bg)] shadow-[var(--shadow-md)]"
      onClick={() => inputRef.current?.focus()}
    >
      {/* Window chrome */}
      <div className="flex items-center justify-between border-b border-[var(--terminal-border)] bg-[var(--terminal-bar)] px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-slate-600/80" aria-hidden="true" />
          <span className="h-2.5 w-2.5 rounded-full bg-slate-600/60" aria-hidden="true" />
          <span className="h-2.5 w-2.5 rounded-full bg-slate-600/40" aria-hidden="true" />
          <span className="ml-2 inline-flex items-center gap-1.5 font-mono text-xs text-slate-400">
            <TerminalIcon className="h-3.5 w-3.5 text-sky-400" />
            ronak@portfolio:~
          </span>
        </div>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation()
            runCommand('clear')
          }}
          className="inline-flex items-center gap-1 rounded-md px-2 py-1 font-mono text-[11px] text-slate-400 transition-colors hover:bg-slate-800 hover:text-slate-200"
        >
          <RotateCcw className="h-3 w-3" />
          <span>clear</span>
        </button>
      </div>

      {/* Output pane */}
      <div
        ref={scrollRef}
        className="max-h-[300px] min-h-[210px] overflow-y-auto px-5 py-4 font-mono text-[12.5px] leading-relaxed sm:text-[13px]"
      >
        {history.length === 0 && (
          <p className="text-slate-500">Terminal cleared. Type &quot;help&quot; to begin.</p>
        )}

        {history.map((entry) => (
          <div key={entry.id} className="mb-3.5 last:mb-0">
            {entry.command && (
              <div className="flex items-center gap-2 text-slate-200">
                <span className="text-sky-400">➜</span>
                <span>{entry.command}</span>
              </div>
            )}
            <div className={`mt-1 space-y-0.5 pl-5 ${entry.isError ? 'text-amber-300' : 'text-slate-300'}`}>
              {entry.lines.map((line, i) => (
                <p key={i} className="break-words whitespace-pre-wrap">
                  {line}
                </p>
              ))}
              {entry.links && (
                <div className="mt-1.5 flex flex-wrap gap-3 pt-1">
                  {entry.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="text-sky-400 underline decoration-sky-400/40 underline-offset-4 transition-colors hover:text-sky-300"
                    >
                      {link.label} ↗
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}

        {/* Input prompt */}
        <label className="mt-3 flex items-center gap-2 text-slate-100">
          <span className="sr-only">Terminal command input</span>
          <span className="shrink-0 text-sky-400">➜</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            spellCheck={false}
            autoComplete="off"
            placeholder="type a command (e.g. projects)"
            className="w-full bg-transparent font-mono text-[13px] text-slate-100 placeholder:text-slate-600 focus:outline-none"
          />
        </label>
      </div>

      {/* Quick command chips */}
      <div className="flex flex-wrap items-center gap-1.5 border-t border-[var(--terminal-border)] bg-[var(--terminal-bar)]/70 px-4 py-2.5">
        {AVAILABLE_COMMANDS.map((cmd) => (
          <button
            key={cmd}
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              runCommand(cmd)
            }}
            className="rounded-md border border-slate-700/80 bg-slate-800/50 px-2.5 py-1 font-mono text-[11px] text-slate-300 transition-colors hover:border-sky-400/60 hover:text-sky-300"
          >
            {cmd}
          </button>
        ))}
      </div>
    </div>
  )
}
