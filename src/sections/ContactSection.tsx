import { motion } from 'framer-motion'
import { Check, Copy, Mail, MapPin, Phone, Send, UserPlus } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { GitHubIcon, LeetCodeIcon, LinkedInIcon } from '../components/BrandIcons'
import { SectionHeading } from '../components/SectionHeading'
import { useToast } from '../hooks/useToast'
import { PROFILE } from '../data/profile'
import { EASE_PREMIUM, VIEWPORT_ONCE } from '../styles/motion'
import { downloadVCard } from '../utils/vcard'

interface FormState {
  name: string
  email: string
  subject: string
  message: string
}

interface FormErrors {
  name?: string
  email?: string
  subject?: string
  message?: string
}

export function ContactSection() {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [errors, setErrors] = useState<FormErrors>({})
  const [status, setStatus] = useState<'idle' | 'submitting' | 'sent' | 'mailto' | 'error'>('idle')
  const [feedback, setFeedback] = useState('')
  const [copied, setCopied] = useState(false)
  const { showToast } = useToast()

  const hasConfiguredEmail = PROFILE.contactEmail.trim().length > 0
  const displayedEmail = hasConfiguredEmail
    ? PROFILE.contactEmail
    : PROFILE.contactEmailDisplayPlaceholder

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(displayedEmail)
      setCopied(true)
      showToast('Email copied to clipboard')
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      setCopied(false)
      showToast('Could not access clipboard', 'info')
    }
  }

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.phone)
      showToast('Phone number copied to clipboard')
    } catch {
      showToast('Could not access clipboard', 'info')
    }
  }

  const validate = (): FormErrors => {
    const next: FormErrors = {}
    if (form.name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).'
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.'
    }
    if (form.subject.trim().length < 3) {
      next.subject = 'Please add a short subject line.'
    }
    if (form.message.trim().length < 15) {
      next.message = 'Please include a message (at least 15 characters).'
    }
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
        setFeedback(
          'Could not reach the configured email endpoint. Please connect via LinkedIn or email directly.',
        )
      }
      return
    }

    // Functional mailto fallback when an email service endpoint is not configured
    const targetEmail = hasConfiguredEmail ? PROFILE.contactEmail : ''
    if (targetEmail) {
      const mailtoUrl = `mailto:${encodeURIComponent(targetEmail)}?subject=${encodeURIComponent(
        form.subject,
      )}&body=${encodeURIComponent(
        `Hi Ronak,\n\n${form.message}\n\nBest,\n${form.name} (${form.email})`,
      )}`
      window.location.href = mailtoUrl
      setStatus('mailto')
      setFeedback('Opening your default email client with the validated message pre-filled.')
    } else {
      setStatus('mailto')
      setFeedback(
        'Form validated! Add VITE_CONTACT_EMAIL (or update contactEmail in src/data/profile.ts) to activate the mailto target, or connect via LinkedIn directly.',
      )
    }
  }

  return (
    <section id="contact" className="section-divider py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left info column */}
          <div className="lg:col-span-5">
            <SectionHeading
              index="07"
              eyebrow="Contact"
              title="Let's Connect."
              description="Open to internship opportunities, technical conversations, and learning collaborations in software development, cybersecurity, and AI security."
            />

            {/* Copy Email Card */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.45, ease: EASE_PREMIUM }}
              className="surface-card mt-8 rounded-2xl p-5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                  <Mail className="h-3.5 w-3.5 text-[var(--accent)]" />
                  Direct Email
                </span>
                {!hasConfiguredEmail && (
                  <span className="rounded-full bg-[var(--warning-soft)] px-2 py-0.5 font-mono text-[10px] font-medium text-[var(--warning)]">
                    Placeholder
                  </span>
                )}
              </div>

              <div className="mt-3 flex items-center justify-between gap-3">
                <p className="truncate font-mono text-sm font-medium text-[var(--ink)]">
                  {displayedEmail}
                </p>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg border border-[var(--line)] bg-[var(--surface-subtle)] px-3 text-xs font-medium text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[var(--success)]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              {!hasConfiguredEmail && (
                <p className="mt-2.5 text-xs text-[var(--ink-muted)]">
                  Replace this placeholder by setting <code className="text-[var(--ink)]">contactEmail</code> in{' '}
                  <code className="text-[var(--ink)]">src/data/profile.ts</code> or{' '}
                  <code className="text-[var(--ink)]">VITE_CONTACT_EMAIL</code>.
                </p>
              )}
            </motion.div>

            {/* Phone & Location Card */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.45, delay: 0.06, ease: EASE_PREMIUM }}
              className="surface-card mt-4 grid gap-4 rounded-2xl p-5 sm:grid-cols-2"
            >
              <div>
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                  <Phone className="h-3.5 w-3.5 text-[var(--accent)]" />
                  Phone
                </span>
                <div className="mt-1.5 flex items-center gap-2">
                  <a
                    href={PROFILE.phoneHref}
                    className="font-mono text-sm font-medium text-[var(--ink)] transition-colors hover:text-[var(--accent)]"
                  >
                    {PROFILE.phone}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyPhone}
                    aria-label="Copy phone number"
                    className="rounded-md border border-[var(--line)] p-1 text-[var(--ink-muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    <Copy className="h-3 w-3" />
                  </button>
                </div>
              </div>
              <div>
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                  <MapPin className="h-3.5 w-3.5 text-[var(--accent)]" />
                  Location
                </span>
                <p className="mt-1.5 text-sm font-medium text-[var(--ink)]">{PROFILE.location}</p>
                <p className="text-xs text-[var(--ink-muted)]">College: {PROFILE.collegeLocation}</p>
              </div>
            </motion.div>

            {/* Quick social & vCard rows */}
            <div className="mt-5 flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => {
                  downloadVCard()
                  showToast('Saved Ronak_Thakur.vcf contact card')
                }}
                className="inline-flex h-10 items-center gap-2 rounded-full bg-[var(--ink)] px-4 text-sm font-semibold text-[var(--bg)] transition-opacity hover:opacity-90"
              >
                <UserPlus className="h-4 w-4" />
                <span>Save vCard</span>
              </button>
              <a
                href={PROFILE.profiles.linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] px-4 text-sm font-medium text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <LinkedInIcon className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
              <a
                href={PROFILE.profiles.github.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] px-4 text-sm font-medium text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>GitHub</span>
              </a>
              <a
                href={PROFILE.profiles.leetcode.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] px-4 text-sm font-medium text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <LeetCodeIcon className="h-4 w-4" />
                <span>LeetCode</span>
              </a>
            </div>
          </div>

          {/* Right validated form column */}
          <motion.form
            onSubmit={handleSubmit}
            noValidate
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.5, ease: EASE_PREMIUM }}
            className="surface-card rounded-3xl p-6 sm:p-8 lg:col-span-7"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block text-xs font-semibold tracking-wide text-[var(--ink-secondary)]"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={form.name}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, name: e.target.value }))
                    if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }))
                  }}
                  placeholder="Your name"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  className={`h-11 w-full rounded-xl border bg-[var(--bg)] px-3.5 text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)] transition-colors focus:border-[var(--accent)] focus:outline-none ${
                    errors.name ? 'border-rose-500/80' : 'border-[var(--line)]'
                  }`}
                />
                {errors.name && (
                  <p id="contact-name-error" role="alert" className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block text-xs font-semibold tracking-wide text-[var(--ink-secondary)]"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, email: e.target.value }))
                    if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }))
                  }}
                  placeholder="you@company.com"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'contact-email-error' : undefined}
                  className={`h-11 w-full rounded-xl border bg-[var(--bg)] px-3.5 text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)] transition-colors focus:border-[var(--accent)] focus:outline-none ${
                    errors.email ? 'border-rose-500/80' : 'border-[var(--line)]'
                  }`}
                />
                {errors.email && (
                  <p id="contact-email-error" role="alert" className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-subject"
                className="mb-1.5 block text-xs font-semibold tracking-wide text-[var(--ink-secondary)]"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                value={form.subject}
                onChange={(e) => {
                  setForm((prev) => ({ ...prev, subject: e.target.value }))
                  if (errors.subject) setErrors((prev) => ({ ...prev, subject: undefined }))
                }}
                placeholder="Internship opportunity / Project collaboration"
                aria-invalid={Boolean(errors.subject)}
                aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                className={`h-11 w-full rounded-xl border bg-[var(--bg)] px-3.5 text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)] transition-colors focus:border-[var(--accent)] focus:outline-none ${
                  errors.subject ? 'border-rose-500/80' : 'border-[var(--line)]'
                }`}
              />
              {errors.subject && (
                <p id="contact-subject-error" role="alert" className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                  {errors.subject}
                </p>
              )}
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-message"
                className="mb-1.5 block text-xs font-semibold tracking-wide text-[var(--ink-secondary)]"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={5}
                value={form.message}
                onChange={(e) => {
                  setForm((prev) => ({ ...prev, message: e.target.value }))
                  if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }))
                }}
                placeholder="Tell me about the role, project, or question..."
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'contact-message-error' : undefined}
                className={`w-full resize-y rounded-xl border bg-[var(--bg)] px-3.5 py-3 text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)] transition-colors focus:border-[var(--accent)] focus:outline-none ${
                  errors.message ? 'border-rose-500/80' : 'border-[var(--line)]'
                }`}
              />
              {errors.message && (
                <p id="contact-message-error" role="alert" className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                  {errors.message}
                </p>
              )}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <p className="font-mono text-[11px] text-[var(--ink-muted)]">
                {PROFILE.contactEndpoint
                  ? 'Connected via configured endpoint'
                  : 'Uses mailto fallback until endpoint is configured'}
              </p>
              <button
                type="submit"
                disabled={status === 'submitting'}
                className="inline-flex h-11 items-center gap-2 rounded-full bg-[var(--accent)] px-6 text-sm font-semibold text-white transition-all hover:bg-[var(--accent-hover)] disabled:opacity-60"
              >
                <Send className="h-4 w-4" />
                <span>{status === 'submitting' ? 'Sending…' : 'Send Message'}</span>
              </button>
            </div>

            {feedback && (
              <div
                role="status"
                className={`mt-5 rounded-xl border px-4 py-3 text-sm ${
                  status === 'sent'
                    ? 'border-emerald-500/30 bg-[var(--success-soft)] text-[var(--success)]'
                    : status === 'error'
                      ? 'border-rose-500/30 bg-rose-500/10 text-rose-600 dark:text-rose-300'
                      : 'border-[var(--line)] bg-[var(--surface-subtle)] text-[var(--ink-secondary)]'
                }`}
              >
                {feedback}
              </div>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  )
}
