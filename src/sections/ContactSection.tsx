import { ArrowUpRight, Check, Copy, Mail, Phone, Send } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { ChapterHeader } from '../components/ChapterHeader'
import { PROFILE } from '../data/profile'
import { useToast } from '../hooks/useToast'

interface FormErrors {
  name?: string
  email?: string
  message?: string
}

export function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState<FormErrors>({})
  const [statusMessage, setStatusMessage] = useState('')
  const [copiedEmail, setCopiedEmail] = useState(false)
  const { showToast } = useToast()

  const handleCopy = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text)
      showToast(`${label} copied`)
      if (label === 'Email') {
        setCopiedEmail(true)
        window.setTimeout(() => setCopiedEmail(false), 2000)
      }
    } catch {
      showToast('Could not access clipboard', 'info')
    }
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const next: FormErrors = {}
    if (form.name.trim().length < 2) next.name = 'Please enter your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      next.email = 'Please enter a valid email address.'
    if (form.message.trim().length < 10)
      next.message = 'Please enter a short message (10+ characters).'

    setErrors(next)
    if (Object.keys(next).length > 0) return

    const mailtoUrl = `mailto:${encodeURIComponent(
      PROFILE.contactEmail,
    )}?subject=${encodeURIComponent(`Portfolio Inquiry from ${form.name}`)}&body=${encodeURIComponent(
      `Hi Ronak,\n\n${form.message}\n\nBest,\n${form.name} (${form.email})`,
    )}`
    window.location.href = mailtoUrl
    setStatusMessage(`Opening your email app addressed to ${PROFILE.contactEmail}.`)
  }

  return (
    <section id="contact" className="bg-[var(--bg)] pb-24 sm:pb-28">
      <div className="container-noir">
        <ChapterHeader index="06" label="CONTACT" rightMeta="LET'S CONNECT" />

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <h2 className="serif-title text-[clamp(3rem,5.8vw,5.2rem)] leading-[0.98] text-[var(--ink)]">
              Something great
              <br />
              starts with <em className="font-normal italic text-[var(--accent)]">a hello.</em>
            </h2>

            <p className="mt-5 max-w-md text-sm leading-relaxed text-[var(--muted)]">
              Open to software engineering, cybersecurity, and AI security internships. Feel free
              to reach out directly.
            </p>

            <div className="mt-8 space-y-4 border-t border-[var(--line)] pt-6 text-sm">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <a
                  href={`mailto:${PROFILE.contactEmail}`}
                  className="inline-flex items-center gap-2 font-mono text-[var(--ink)] transition-colors hover:text-[var(--accent)]"
                >
                  <Mail className="h-4 w-4 text-[var(--accent)]" />
                  <span>{PROFILE.contactEmail}</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.contactEmail, 'Email')}
                  className="inline-flex h-8 cursor-pointer items-center gap-1 rounded-full border border-[var(--line)] px-3 font-mono text-[10px] text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  {copiedEmail ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                  <span>{copiedEmail ? 'COPIED' : 'COPY'}</span>
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2">
                <a
                  href={PROFILE.phoneHref}
                  className="inline-flex items-center gap-2 font-mono text-[var(--ink)] transition-colors hover:text-[var(--accent)]"
                >
                  <Phone className="h-4 w-4 text-[var(--accent)]" />
                  <span>{PROFILE.phone}</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.phone, 'Phone number')}
                  className="inline-flex h-8 cursor-pointer items-center gap-1 rounded-full border border-[var(--line)] px-3 font-mono text-[10px] text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <Copy className="h-3 w-3" />
                  <span>COPY</span>
                </button>
              </div>

              <div className="flex flex-wrap gap-6 pt-3">
                <a
                  href={PROFILE.profiles.github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link text-xs font-medium"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
                <a
                  href={PROFILE.profiles.linkedin.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link text-xs font-medium"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
                <a
                  href={PROFILE.profiles.leetcode.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link text-xs font-medium"
                >
                  <span>LeetCode</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="surface-card rounded-2xl p-6 sm:p-8 lg:col-span-6"
          >
            <div className="space-y-5">
              <div>
                <label htmlFor="contact-name" className="mono-label mb-1.5 block text-[var(--muted)]">
                  NAME
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={form.name}
                  onChange={(e) => {
                    setForm((p) => ({ ...p, name: e.target.value }))
                    if (errors.name) setErrors((p) => ({ ...p, name: undefined }))
                  }}
                  placeholder="Your name"
                  aria-invalid={Boolean(errors.name)}
                  className={`h-11 w-full border-b bg-transparent px-1 text-sm text-[var(--ink)] placeholder:text-[var(--muted)]/60 focus:border-[var(--accent)] focus:outline-none ${
                    errors.name ? 'border-[var(--danger)]' : 'border-[var(--line-strong)]'
                  }`}
                />
                {errors.name && (
                  <p role="alert" className="mt-1.5 text-xs text-[var(--danger)]">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-email" className="mono-label mb-1.5 block text-[var(--muted)]">
                  EMAIL
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => {
                    setForm((p) => ({ ...p, email: e.target.value }))
                    if (errors.email) setErrors((p) => ({ ...p, email: undefined }))
                  }}
                  placeholder="you@company.com"
                  aria-invalid={Boolean(errors.email)}
                  className={`h-11 w-full border-b bg-transparent px-1 text-sm text-[var(--ink)] placeholder:text-[var(--muted)]/60 focus:border-[var(--accent)] focus:outline-none ${
                    errors.email ? 'border-[var(--danger)]' : 'border-[var(--line-strong)]'
                  }`}
                />
                {errors.email && (
                  <p role="alert" className="mt-1.5 text-xs text-[var(--danger)]">
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-message" className="mono-label mb-1.5 block text-[var(--muted)]">
                  MESSAGE
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={form.message}
                  onChange={(e) => {
                    setForm((p) => ({ ...p, message: e.target.value }))
                    if (errors.message) setErrors((p) => ({ ...p, message: undefined }))
                  }}
                  placeholder="Internship opportunity, role details, or a quick note..."
                  aria-invalid={Boolean(errors.message)}
                  className={`w-full resize-y border-b bg-transparent px-1 py-2 text-sm text-[var(--ink)] placeholder:text-[var(--muted)]/60 focus:border-[var(--accent)] focus:outline-none ${
                    errors.message ? 'border-[var(--danger)]' : 'border-[var(--line-strong)]'
                  }`}
                />
                {errors.message && (
                  <p role="alert" className="mt-1.5 text-xs text-[var(--danger)]">
                    {errors.message}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
              <span className="mono-label text-[var(--muted)]">OPENS EMAIL CLIENT</span>
              <button
                type="submit"
                className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-full bg-[var(--ink)] px-6 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--bg)] transition-colors hover:bg-[var(--accent)] hover:text-[var(--accent-ink)]"
              >
                <Send className="h-3.5 w-3.5" />
                <span>Send Message</span>
              </button>
            </div>

            {statusMessage && (
              <p
                role="status"
                className="mt-4 rounded-xl border border-[var(--line)] bg-[var(--surface-subtle)] px-4 py-3 text-xs text-[var(--ink-secondary)]"
              >
                {statusMessage}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}
