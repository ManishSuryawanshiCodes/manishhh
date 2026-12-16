import { useEffect, useState } from 'react'
import { useForm, ValidationError } from '@formspree/react'
import { ArrowUpRight, Check, Clock, Copy, Mail, Phone, Send } from 'lucide-react'
import { personalInfo } from '../../data/personal'

function getPuneTimeString(): string {
  return new Intl.DateTimeFormat('en-IN', {
    timeZone: personalInfo.timezone,
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  }).format(new Date())
}

export function ContactSection() {
  const [state, handleSubmit] = useForm(personalInfo.formspreeId)
  const [puneTime, setPuneTime] = useState<string>(() => getPuneTimeString())
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null)
  const [formErrors, setFormErrors] = useState<{
    name?: string
    email?: string
    message?: string
  }>({})

  useEffect(() => {
    const timer = window.setInterval(() => {
      setPuneTime(getPuneTimeString())
    }, 30000)
    return () => window.clearInterval(timer)
  }, [])

  const copyValue = async (field: 'email' | 'phone', value: string) => {
    try {
      await navigator.clipboard.writeText(value)
      setCopiedField(field)
      window.setTimeout(() => setCopiedField(null), 2000)
    } catch {
      // Ignore if clipboard blocked
    }
  }

  const onFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const name = String(formData.get('name') ?? '').trim()
    const email = String(formData.get('email') ?? '').trim()
    const message = String(formData.get('message') ?? '').trim()

    const nextErrors: { name?: string; email?: string; message?: string } = {}
    if (!name) nextErrors.name = 'Enter your name.'
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = 'Enter a valid email address.'
    }
    if (message.length < 10) {
      nextErrors.message = 'Add at least 10 characters.'
    }

    if (Object.keys(nextErrors).length > 0) {
      setFormErrors(nextErrors)
      return
    }

    setFormErrors({})
    await handleSubmit(e)
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2
              id="contact-heading"
              className="font-display text-3xl font-bold tracking-[-0.025em] text-[var(--ink-primary)] sm:text-4xl"
            >
              Let&apos;s Build Together
            </h2>
            <p className="mt-3 max-w-[40ch] text-base leading-relaxed text-[var(--ink-secondary)]">
              Open to full-time software engineering, GenAI roles, and product builds.
            </p>

            <div className="mt-6 space-y-3">
              <div className="studio-card flex items-center gap-3 rounded-2xl px-4 py-3.5">
                <Clock className="h-4 w-4 shrink-0 text-[#F59E0B]" aria-hidden="true" />
                <div>
                  <div className="font-mono-tabular text-[11px] font-medium text-[var(--ink-secondary)] uppercase">
                    Pune IST Time
                  </div>
                  <div className="font-mono-tabular text-sm font-semibold text-[var(--ink-primary)]">
                    {puneTime} · {personalInfo.location}
                  </div>
                </div>
              </div>

              <div className="studio-card flex items-center justify-between gap-3 rounded-2xl px-4 py-3">
                <div className="flex min-w-0 items-center gap-3">
                  <Mail className="h-4 w-4 shrink-0 text-[#2563EB] dark:text-[#60A5FA]" aria-hidden="true" />
                  <div className="min-w-0">
                    <div className="font-mono-tabular text-[11px] font-medium text-[var(--ink-secondary)] uppercase">
                      Email
                    </div>
                    <a
                      href={`mailto:${personalInfo.email}`}
                      className="block truncate text-sm font-semibold text-[var(--ink-primary)] hover:underline"
                    >
                      {personalInfo.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => copyValue('email', personalInfo.email)}
                  aria-label="Copy email address"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[var(--bg-secondary)] px-3 text-xs font-medium text-[var(--ink-primary)] transition-colors hover:bg-[#2563EB] hover:text-white dark:hover:bg-[#60A5FA] dark:hover:text-[#0B0E17]"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="studio-card flex items-center justify-between gap-3 rounded-2xl px-4 py-3">
                <div className="flex min-w-0 items-center gap-3">
                  <Phone className="h-4 w-4 shrink-0 text-[#2563EB] dark:text-[#60A5FA]" aria-hidden="true" />
                  <div className="min-w-0">
                    <div className="font-mono-tabular text-[11px] font-medium text-[var(--ink-secondary)] uppercase">
                      Phone
                    </div>
                    <a
                      href={`tel:${personalInfo.phone}`}
                      className="font-mono-tabular block truncate text-sm font-semibold text-[var(--ink-primary)] hover:underline"
                    >
                      {personalInfo.phone}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => copyValue('phone', personalInfo.phone)}
                  aria-label="Copy phone number"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[var(--bg-secondary)] px-3 text-xs font-medium text-[var(--ink-primary)] transition-colors hover:bg-[#2563EB] hover:text-white dark:hover:bg-[#60A5FA] dark:hover:text-[#0B0E17]"
                >
                  {copiedField === 'phone' ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div aria-live="polite" className="sr-only">
                {copiedField ? `Copied ${copiedField} to clipboard.` : ''}
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={personalInfo.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="studio-card inline-flex min-h-[44px] items-center gap-2 rounded-xl px-4 text-sm font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--border-strong)]"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-4 w-4 text-[#2563EB] dark:text-[#60A5FA]" aria-hidden="true" />
              </a>

              <a
                href={personalInfo.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="studio-card inline-flex min-h-[44px] items-center gap-2 rounded-xl px-4 text-sm font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--border-strong)]"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-4 w-4 text-[#2563EB] dark:text-[#60A5FA]" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="studio-card rounded-2xl p-6 sm:p-8">
              {state.succeeded ? (
                <div role="status" className="py-10">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#2563EB]/12 text-[#2563EB] dark:bg-[#60A5FA]/15 dark:text-[#60A5FA]">
                    <Check className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display mt-4 text-2xl font-bold text-[var(--ink-primary)]">
                    Message Sent
                  </h3>
                  <p className="mt-2 max-w-[44ch] text-sm leading-relaxed text-[var(--ink-secondary)]">
                    Delivered to {personalInfo.email}. I will reply within one business day.
                  </p>
                </div>
              ) : (
                <form onSubmit={onFormSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold text-[var(--ink-primary)]"
                      >
                        Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        aria-invalid={Boolean(formErrors.name)}
                        className="mt-2 min-h-[46px] w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-4 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-secondary)] focus:border-[#2563EB] focus:outline-none dark:focus:border-[#60A5FA]"
                        placeholder="Priya Deshmukh"
                      />
                      {formErrors.name && (
                        <p className="mt-1.5 text-xs font-medium text-[#D97706] dark:text-[#F59E0B]" role="alert">
                          {formErrors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold text-[var(--ink-primary)]"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        aria-invalid={Boolean(formErrors.email)}
                        className="mt-2 min-h-[46px] w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-4 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-secondary)] focus:border-[#2563EB] focus:outline-none dark:focus:border-[#60A5FA]"
                        placeholder="you@company.com"
                      />
                      {formErrors.email && (
                        <p className="mt-1.5 text-xs font-medium text-[#D97706] dark:text-[#F59E0B]" role="alert">
                          {formErrors.email}
                        </p>
                      )}
                      <ValidationError
                        prefix="Email"
                        field="email"
                        errors={state.errors}
                        className="mt-1.5 text-xs font-medium text-[#D97706] dark:text-[#F59E0B]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold text-[var(--ink-primary)]"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      required
                      aria-invalid={Boolean(formErrors.message)}
                      className="mt-2 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-4 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-secondary)] focus:border-[#2563EB] focus:outline-none dark:focus:border-[#60A5FA]"
                      placeholder="Role, project scope, or timeline..."
                    />
                    {formErrors.message && (
                      <p className="mt-1.5 text-xs font-medium text-[#D97706] dark:text-[#F59E0B]" role="alert">
                        {formErrors.message}
                      </p>
                    )}
                    <ValidationError
                      prefix="Message"
                      field="message"
                      errors={state.errors}
                      className="mt-1.5 text-xs font-medium text-[#D97706] dark:text-[#F59E0B]"
                    />
                  </div>

                  {state.errors && state.errors.getFormErrors().length > 0 && (
                    <p className="text-xs font-medium text-[#D97706] dark:text-[#F59E0B]" role="alert">
                      Delivery failed. Please retry or email {personalInfo.email} directly.
                    </p>
                  )}

                  <div className="flex items-center justify-between gap-4 pt-1">
                    <span className="font-mono-tabular text-xs text-[var(--ink-secondary)]">
                      Formspree · Direct
                    </span>
                    <button
                      type="submit"
                      disabled={state.submitting}
                      className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-[#2563EB] px-6 text-sm font-semibold text-white shadow-sm transition-transform duration-150 hover:bg-[#1D4ED8] active:scale-[0.98] disabled:opacity-60 dark:bg-[#60A5FA] dark:text-[#0B0E17] dark:hover:bg-[#93C5FD]"
                    >
                      <span>{state.submitting ? 'Sending...' : 'Send Message'}</span>
                      <Send className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
