import { ArrowUpRight, Check, Copy, Mail, Phone, Send, UserPlus } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { ChapterHeader } from '../components/ChapterHeader'
import { PROFILE } from '../data/profile'
import { useToast } from '../hooks/useToast'
import { downloadVCard } from '../utils/vcard'

interface FormErrors {
  name?: string
  email?: string
  subject?: string
  message?: string
}

export function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [errors, setErrors] = useState<FormErrors>({})
  const [status, setStatus] = useState<'idle' | 'submitting' | 'sent' | 'mailto' | 'error'>('idle')
  const [feedback, setFeedback] = useState('')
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

  const validate = (): FormErrors => {
    const next: FormErrors = {}
    if (form.name.trim().length < 2) next.name = 'Please enter your name (at least 2 characters).'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      next.email = 'Please enter a valid email address.'
    if (form.subject.trim().length < 3) next.subject = 'Please add a short subject line.'
    if (form.message.trim().length < 15)
      next.message = 'Please include a message (at least 15 characters).'
    return next
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    const nextErrors = validate()
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    if (PROFILE.contactEndpoint) {
      setStatus('submitting')
      setFeedback('')
      try {
        const res = await fetch(PROFILE.contactEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(form),
        })
        if (!res.ok) throw new Error('Submission failed')
        setStatus('sent')
        setFeedback('Message sent successfully. Thank you for reaching out.')
        setForm({ name: '', email: '', subject: '', message: '' })
      } catch {
        setStatus('error')
        setFeedback('Could not reach the configured endpoint. Email directly instead.')
      }
      return
    }

    const mailtoUrl = `mailto:${encodeURIComponent(PROFILE.contactEmail)}?subject=${encodeURIComponent(
      form.subject,
    )}&body=${encodeURIComponent(
      `Hi Ronak,\n\n${form.message}\n\nBest,\n${form.name} (${form.email})`,
    )}`
    window.location.href = mailtoUrl
    setStatus('mailto')
    setFeedback(`Opening your email app addressed to ${PROFILE.contactEmail}.`)
  }

  return (
    <section id="contact" className="bg-[var(--bg)] pb-24 sm:pb-28">
      <div className="container-noir">
        <ChapterHeader
          index="06"
          label="THE NEXT CHAPTER"
          rightMeta="LET'S MAKE IT MATTER"
        />

        {/* Monumental Reference Closing CTA */}
        <div>
          <span className="mono-label inline-flex items-center gap-2 text-[var(--ink-secondary)]">
            <span className="inline-block h-[6px] w-[6px] rounded-full bg-[var(--accent)]" />
            <span>OPEN TO INTERNSHIP OPPORTUNITIES</span>
          </span>

          <h2 className="serif-title mt-6 text-[clamp(3.3rem,7vw,6.8rem)] leading-[0.98] text-[var(--ink)]">
            Something great
            <br />
            starts with <em className="font-normal italic text-[var(--accent)]">a hello.</em>
          </h2>

          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
            <a
              href={`mailto:${PROFILE.contactEmail}`}
              className="editorial-link font-display text-2xl sm:text-3xl"
            >
              <span>Let&apos;s connect</span>
              <ArrowUpRight className="h-5 w-5" />
            </a>
            <p className="max-w-md text-sm leading-relaxed text-[var(--muted)]">
              Internships, software engineering projects, cybersecurity &amp; AI security
              conversations. If our worlds overlap, I&apos;d love to hear from you.
            </p>
          </div>
        </div>

        {/* Clean Contact Details + Validated Form Split */}
        <div className="mt-14 grid gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-2xl border border-[var(--line)] bg-[#080808] p-5">
              <p className="mono-label inline-flex items-center gap-2 text-[var(--muted)]">
                <Mail className="h-3.5 w-3.5 text-[var(--accent)]" />
                DIRECT EMAIL
              </p>
              <div className="mt-3 flex items-center justify-between gap-3">
                <a
                  href={`mailto:${PROFILE.contactEmail}`}
                  className="truncate font-mono text-sm text-[var(--ink)] hover:text-[var(--accent)]"
                >
                  {PROFILE.contactEmail}
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.contactEmail, 'Email')}
                  className="inline-flex h-8 shrink-0 items-center gap-1 rounded-full border border-[var(--line)] px-3 font-mono text-[10px] text-[var(--ink-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  {copiedEmail ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
                  <span>{copiedEmail ? 'COPIED' : 'COPY'}</span>
                </button>
              </div>
            </div>

            <div className="rounded-2xl border border-[var(--line)] bg-[#080808] p-5">
              <p className="mono-label inline-flex items-center gap-2 text-[var(--muted)]">
                <Phone className="h-3.5 w-3.5 text-[var(--accent)]" />
                PHONE · {PROFILE.location.toUpperCase()}
              </p>
              <div className="mt-3 flex items-center justify-between gap-3">
                <a
                  href={PROFILE.phoneHref}
                  className="font-mono text-sm text-[var(--ink)] hover:text-[var(--accent)]"
                >
                  {PROFILE.phone}
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.phone, 'Phone number')}
                  className="inline-flex h-8 shrink-0 items-center gap-1 rounded-full border border-[var(--line)] px-3 font-mono text-[10px] text-[var(--ink-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <Copy className="h-3 w-3" />
                  <span>COPY</span>
                </button>
              </div>
              <p className="mt-2 text-xs text-[var(--muted)]">
                Studying at JIIT, {PROFILE.collegeLocation}
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                downloadVCard()
                showToast('Saved Ronak_Thakur.vcf contact card')
              }}
              className="pill-cta h-11 w-full text-xs font-semibold uppercase tracking-[0.12em]"
            >
              <UserPlus className="h-4 w-4" />
              <span>Save Contact Card (.vcf)</span>
            </button>
          </div>

          {/* Validated Form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-2xl border border-[var(--line)] bg-[#080808] p-6 sm:p-8 lg:col-span-7"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="mono-label mb-2 block text-[var(--muted)]">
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
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  className={`h-11 w-full border-b bg-transparent px-1 text-sm text-[var(--ink)] placeholder:text-white/25 focus:border-[var(--accent)] focus:outline-none ${
                    errors.name ? 'border-rose-500' : 'border-[var(--line-strong)]'
                  }`}
                />
                {errors.name && (
                  <p id="contact-name-error" role="alert" className="mt-1.5 text-xs text-rose-400">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-email" className="mono-label mb-2 block text-[var(--muted)]">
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
                  aria-describedby={errors.email ? 'contact-email-error' : undefined}
                  className={`h-11 w-full border-b bg-transparent px-1 text-sm text-[var(--ink)] placeholder:text-white/25 focus:border-[var(--accent)] focus:outline-none ${
                    errors.email ? 'border-rose-500' : 'border-[var(--line-strong)]'
                  }`}
                />
                {errors.email && (
                  <p id="contact-email-error" role="alert" className="mt-1.5 text-xs text-rose-400">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-5">
              <label htmlFor="contact-subject" className="mono-label mb-2 block text-[var(--muted)]">
                SUBJECT
              </label>
              <input
                id="contact-subject"
                type="text"
                value={form.subject}
                onChange={(e) => {
                  setForm((p) => ({ ...p, subject: e.target.value }))
                  if (errors.subject) setErrors((p) => ({ ...p, subject: undefined }))
                }}
                placeholder="Internship opportunity / Collaboration"
                aria-invalid={Boolean(errors.subject)}
                aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                className={`h-11 w-full border-b bg-transparent px-1 text-sm text-[var(--ink)] placeholder:text-white/25 focus:border-[var(--accent)] focus:outline-none ${
                  errors.subject ? 'border-rose-500' : 'border-[var(--line-strong)]'
                }`}
              />
              {errors.subject && (
                <p id="contact-subject-error" role="alert" className="mt-1.5 text-xs text-rose-400">
                  {errors.subject}
                </p>
              )}
            </div>

            <div className="mt-5">
              <label htmlFor="contact-message" className="mono-label mb-2 block text-[var(--muted)]">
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
                placeholder="Tell me about the role, project, or question..."
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'contact-message-error' : undefined}
                className={`w-full resize-y border-b bg-transparent px-1 py-2 text-sm text-[var(--ink)] placeholder:text-white/25 focus:border-[var(--accent)] focus:outline-none ${
                  errors.message ? 'border-rose-500' : 'border-[var(--line-strong)]'
                }`}
              />
              {errors.message && (
                <p id="contact-message-error" role="alert" className="mt-1.5 text-xs text-rose-400">
                  {errors.message}
                </p>
              )}
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
              <span className="mono-label text-[var(--muted)]">
                {PROFILE.contactEndpoint ? 'DIRECT ENDPOINT READY' : 'OPENS MAILTO FALLBACK'}
              </span>
              <button
                type="submit"
                disabled={status === 'submitting'}
                className="inline-flex h-11 items-center gap-2 rounded-full bg-[var(--ink)] px-6 text-xs font-semibold uppercase tracking-[0.12em] text-[#030303] transition-colors hover:bg-[var(--accent)] disabled:opacity-60"
              >
                <Send className="h-3.5 w-3.5" />
                <span>{status === 'submitting' ? 'Sending...' : 'Send Message'}</span>
              </button>
            </div>

            {feedback && (
              <p
                role="status"
                className="mt-5 rounded-xl border border-[var(--line)] bg-white/[0.04] px-4 py-3 text-xs text-[var(--ink-secondary)]"
              >
                {feedback}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}
