import { motion } from 'framer-motion'
import { ChevronRight, Play, ShieldAlert, ShieldCheck } from 'lucide-react'
import { useEffect, useState } from 'react'

interface ReplayScenario {
  id: string
  label: string
  rawPacket: string
  decoded: string
  tuple: string
  rule: string
  severity: 'CLEAN' | 'MEDIUM' | 'HIGH'
  mlVerdict: string
  caveat: string
}

const SCENARIOS: ReplayScenario[] = [
  {
    id: 'sqli',
    label: 'SQLi (Encoded)',
    rawPacket: 'GET /login?user=admin%27+or+1%3D1-- HTTP/1.1',
    decoded: "GET /login?user=admin' or 1=1-- HTTP/1.1",
    tuple: '10.66.4.5:51422 → 10.2.0.20:80 (TCP)',
    rule: 'SIG-SQLI-001 (URL-decoded match)',
    severity: 'HIGH',
    mlVerdict: 'Flagged by signature rule & flow history',
    caveat: 'URL decoding runs before substring inspection inside C++17 SignatureChecker.',
  },
  {
    id: 'xss',
    label: 'XSS Probe',
    rawPacket: 'GET /comment?text=%3Cscript%3Ealert(1)%3C/script%3E HTTP/1.1',
    decoded: 'GET /comment?text=<script>alert(1)</script> HTTP/1.1',
    tuple: '10.66.4.5:51488 → 10.2.0.20:80 (TCP)',
    rule: 'SIG-XSS-001 (payload contains <script>)',
    severity: 'MEDIUM',
    mlVerdict: 'Rendered strictly as plain text in dashboard',
    caveat: 'Harmless pages containing literal <script> strings also trigger SIG-XSS-001.',
  },
  {
    id: 'scan',
    label: '40-Port Scan',
    rawPacket: '40 sequential TCP SYN probes → closed ports 1..40',
    decoded: 'Behaviour rule: rapid distinct destination ports per source IP',
    tuple: '127.0.0.1:* → 127.0.0.1:1..40 (TCP)',
    rule: 'BEHAV-PORTSCAN (loopback test)',
    severity: 'HIGH',
    mlVerdict: 'ML flagged attack (labelled SYNFlood on sim model)',
    caveat: 'Honest repo finding: sim-trained ML mislabelled loopback PortScan as SYNFlood.',
  },
  {
    id: 'benign',
    label: 'Harmless HTTP',
    rawPacket: 'GET /search?q=select+a+blue+shirt HTTP/1.1',
    decoded: 'GET /search?q=select a blue shirt HTTP/1.1',
    tuple: '10.1.0.14:49210 → 10.2.0.20:80 (TCP)',
    rule: 'No signature or behaviour alert fired',
    severity: 'CLEAN',
    mlVerdict: 'Benign flow (0 alerts emitted)',
    caveat: 'Verified loopback test case confirming "select" alone does not trigger SQLi.',
  },
]

const STAGES = ['Capture', 'RingBuffer', 'FlowTable', 'Rules/Decode', 'ML + SQLite']

export function PacketReplayVisualizer() {
  const [scenarioIdx, setScenarioIdx] = useState(0)
  const [step, setStep] = useState(4)
  const [playing, setPlaying] = useState(false)

  const scenario = SCENARIOS[scenarioIdx]

  useEffect(() => {
    if (!playing) return
    const timer = window.setInterval(() => {
      setStep((prev) => {
        if (prev >= STAGES.length - 1) {
          setPlaying(false)
          return prev
        }
        return prev + 1
      })
    }, 560)
    return () => window.clearInterval(timer)
  }, [playing])

  const selectScenario = (idx: number) => {
    setScenarioIdx(idx)
    setStep(0)
    setPlaying(true)
  }

  const handlePlay = () => {
    setStep(0)
    setPlaying(true)
  }

  const sevColor =
    scenario.severity === 'HIGH'
      ? 'bg-rose-500/15 text-rose-300 border-rose-500/30'
      : scenario.severity === 'MEDIUM'
        ? 'bg-amber-500/15 text-amber-300 border-amber-500/30'
        : 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'

  return (
    <div className="flex h-full flex-col justify-between rounded-2xl border border-[#1e293b] bg-[#0b1220] p-4 text-slate-200 sm:p-5">
      {/* Scenario buttons + Play */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {SCENARIOS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => selectScenario(idx)}
              className={`rounded-full border px-2.5 py-1 font-mono text-[10.5px] transition-colors ${
                idx === scenarioIdx
                  ? 'border-sky-400/60 bg-sky-500/20 text-sky-200'
                  : 'border-slate-700 bg-slate-800/60 text-slate-400 hover:text-slate-200'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={handlePlay}
          className="inline-flex items-center gap-1 rounded-full bg-sky-500 px-3 py-1 font-mono text-[10.5px] font-semibold text-slate-950 transition-colors hover:bg-sky-400"
        >
          <Play className="h-2.5 w-2.5 fill-current" />
          Replay
        </button>
      </div>

      {/* Animated 5-stage pipeline */}
      <div className="mt-4 grid grid-cols-5 gap-1">
        {STAGES.map((stage, idx) => {
          const active = idx <= step
          const current = idx === step
          return (
            <div key={stage} className="relative flex flex-col items-center text-center">
              <motion.div
                animate={{
                  backgroundColor: active ? 'rgba(56, 189, 248, 0.22)' : 'rgba(30, 41, 59, 0.65)',
                  borderColor: current
                    ? 'rgb(96, 165, 250)'
                    : active
                      ? 'rgba(96, 165, 250, 0.45)'
                      : 'rgb(51, 65, 85)',
                }}
                transition={{ duration: 0.22 }}
                className="flex h-7 w-full items-center justify-center rounded-lg border font-mono text-[9.5px] font-semibold text-slate-200"
              >
                0{idx + 1}
              </motion.div>
              <span className="mt-1 line-clamp-1 font-mono text-[9px] text-slate-400">{stage}</span>
            </div>
          )
        })}
      </div>

      {/* Packet trace readout */}
      <div className="mt-4 space-y-2 rounded-xl border border-slate-800 bg-[#060a14] p-3.5 font-mono text-[11px] leading-relaxed">
        <div className="flex items-center justify-between gap-2">
          <span className="truncate text-slate-400">{scenario.tuple}</span>
          <span className={`shrink-0 rounded-full border px-2 py-0.5 text-[9.5px] font-semibold ${sevColor}`}>
            {scenario.severity}
          </span>
        </div>

        <p className="break-words text-[10.5px] text-slate-300">
          <span className="text-sky-400">RAW &gt;</span> {scenario.rawPacket}
        </p>

        {step >= 3 && (
          <p className="break-words text-[10.5px] text-emerald-300/95">
            <span className="text-emerald-400">DEC &gt;</span> {scenario.decoded}
          </p>
        )}

        {step >= 3 && (
          <div className="flex items-start gap-1.5 pt-1 text-slate-200">
            <ChevronRight className="mt-0.5 h-3 w-3 shrink-0 text-sky-400" />
            <span>{scenario.rule}</span>
          </div>
        )}

        {step >= 4 && (
          <div className="flex items-center gap-1.5 pt-1 text-xs">
            {scenario.severity === 'CLEAN' ? (
              <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
            ) : (
              <ShieldAlert className="h-3.5 w-3.5 shrink-0 text-amber-400" />
            )}
            <span className="text-[11px] text-slate-300">{scenario.mlVerdict}</span>
          </div>
        )}
      </div>

      <p className="mt-2.5 font-mono text-[10px] leading-relaxed text-slate-400">
        {scenario.caveat}
      </p>
    </div>
  )
}
