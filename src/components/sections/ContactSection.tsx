import { useEffect, useState } from 'react'
import { useForm, ValidationError } from '@formspree/react'
import { ArrowUpRight, Check, Clock, Copy, Mail, Phone, Send } from 'lucide-react'
import { personalInfo } from '../../data/personal'
import { MagneticCTA, Reveal } from '../motion/MotionPrimitives'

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
      // Ignore if clipboard permission is blocked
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
      className="relative border-t border-[rgba(237,234,227,0.09)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <span className="font-mono-tabular text-xs tracking-[0.12em] text-[#8A8A85] uppercase">
              Direct Channel
            </span>
            <h2
              id="contact-heading"
              className="font-display mt-2 text-3xl font-bold tracking-[-0.03em] text-[#EDEAE3] sm:text-5xl"
            >
              Get in{' '}
              <span className="font-serif-accent font-normal text-[#FF5B2E]">
                Touch
              </span>
            </h2>
            <p className="mt-4 max-w-[40ch] text-base leading-relaxed text-[#8A8A85]">
              Open for Full-Stack Software and Generative AI engineering roles, or technical project builds.
            </p>

            <div className="mt-7 space-y-3">
              <div className="flex items-center gap-3 rounded-xl border border-[rgba(237,234,227,0.09)] bg-[#141416] px-4 py-3.5">
                <Clock className="h-4 w-4 shrink-0 text-[#FF5B2E]" aria-hidden="true" />
                <div>
                  <div className="font-mono-tabular text-[11px] text-[#8A8A85] uppercase">
                    Pune IST
                  </div>
                  <div className="font-mono-tabular text-sm font-medium text-[#EDEAE3]">
                    {puneTime} · {personalInfo.location}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 rounded-xl border border-[rgba(237,234,227,0.09)] bg-[#141416] px-4 py-3">
                <div className="flex min-w-0 items-center gap-3">
                  <Mail className="h-4 w-4 shrink-0 text-[#FF5B2E]" aria-hidden="true" />
                  <div className="min-w-0">
                    <div className="font-mono-tabular text-[11px] text-[#8A8A85] uppercase">
                      Email
                    </div>
                    <a
                      href={`mailto:${personalInfo.email}`}
                      className="block truncate text-sm font-medium text-[#EDEAE3] hover:underline"
                    >
                      {personalInfo.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => copyValue('email', personalInfo.email)}
                  aria-label="Copy email address"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[rgba(237,234,227,0.12)] bg-[#0B0B0C] px-3 text-xs font-medium text-[#EDEAE3] transition-colors hover:border-[#FF5B2E]"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#FF5B2E]" aria-hidden="true" />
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

              <div className="flex items-center justify-between gap-3 rounded-xl border border-[rgba(237,234,227,0.09)] bg-[#141416] px-4 py-3">
                <div className="flex min-w-0 items-center gap-3">
                  <Phone className="h-4 w-4 shrink-0 text-[#FF5B2E]" aria-hidden="true" />
                  <div className="min-w-0">
                    <div className="font-mono-tabular text-[11px] text-[#8A8A85] uppercase">
                      Phone
                    </div>
                    <a
                      href={`tel:${personalInfo.phone}`}
                      className="font-mono-tabular block truncate text-sm font-medium text-[#EDEAE3] hover:underline"
                    >
                      {personalInfo.phone}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => copyValue('phone', personalInfo.phone)}
                  aria-label="Copy phone number"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[rgba(237,234,227,0.12)] bg-[#0B0B0C] px-3 text-xs font-medium text-[#EDEAE3] transition-colors hover:border-[#FF5B2E]"
                >
                  {copiedField === 'phone' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#FF5B2E]" aria-hidden="true" />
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

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={personalInfo.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[rgba(237,234,227,0.12)] bg-[#141416] px-4 text-sm font-medium text-[#EDEAE3] transition-colors hover:border-[#FF5B2E]"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-4 w-4 text-[#FF5B2E]" aria-hidden="true" />
              </a>

              <a
                href={personalInfo.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[rgba(237,234,227,0.12)] bg-[#141416] px-4 text-sm font-medium text-[#EDEAE3] transition-colors hover:border-[#FF5B2E]"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-4 w-4 text-[#FF5B2E]" aria-hidden="true" />
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="rounded-2xl border border-[rgba(237,234,227,0.09)] bg-[#141416] p-6 sm:p-8">
              {state.succeeded ? (
                <div role="status" className="py-10">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#FF5B2E]/15 text-[#FF5B2E]">
                    <Check className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display mt-4 text-2xl font-bold text-[#EDEAE3]">
                    Message Sent
                  </h3>
                  <p className="mt-2 max-w-[44ch] text-sm leading-relaxed text-[#8A8A85]">
                    Delivered to {personalInfo.email}. I will reply within one business day.
                  </p>
                </div>
              ) : (
                <form onSubmit={onFormSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium text-[#EDEAE3]"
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
                        className="mt-2 min-h-[46px] w-full rounded-lg border border-[rgba(237,234,227,0.12)] bg-[#0B0B0C] px-4 text-sm text-[#EDEAE3] placeholder:text-[#8A8A85] focus:border-[#FF5B2E] focus:outline-none"
                        placeholder="Your name"
                      />
                      {formErrors.name && (
                        <p className="mt-1.5 text-xs text-[#FF5B2E]" role="alert">
                          {formErrors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium text-[#EDEAE3]"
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
                        className="mt-2 min-h-[46px] w-full rounded-lg border border-[rgba(237,234,227,0.12)] bg-[#0B0B0C] px-4 text-sm text-[#EDEAE3] placeholder:text-[#8A8A85] focus:border-[#FF5B2E] focus:outline-none"
                        placeholder="you@company.com"
                      />
                      {formErrors.email && (
                        <p className="mt-1.5 text-xs text-[#FF5B2E]" role="alert">
                          {formErrors.email}
                        </p>
                      )}
                      <ValidationError
                        prefix="Email"
                        field="email"
                        errors={state.errors}
                        className="mt-1.5 text-xs text-[#FF5B2E]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium text-[#EDEAE3]"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      required
                      aria-invalid={Boolean(formErrors.message)}
                      className="mt-2 w-full rounded-lg border border-[rgba(237,234,227,0.12)] bg-[#0B0B0C] p-4 text-sm text-[#EDEAE3] placeholder:text-[#8A8A85] focus:border-[#FF5B2E] focus:outline-none"
                      placeholder="Role, technical scope, or timeline..."
                    />
                    {formErrors.message && (
                      <p className="mt-1.5 text-xs text-[#FF5B2E]" role="alert">
                        {formErrors.message}
                      </p>
                    )}
                    <ValidationError
                      prefix="Message"
                      field="message"
                      errors={state.errors}
                      className="mt-1.5 text-xs text-[#FF5B2E]"
                    />
                  </div>

                  {state.errors && state.errors.getFormErrors().length > 0 && (
                    <p className="text-xs text-[#FF5B2E]" role="alert">
                      Delivery failed. Please retry or email {personalInfo.email} directly.
                    </p>
                  )}

                  <div className="flex items-center justify-between gap-4 pt-1">
                    <span className="font-mono-tabular text-xs text-[#8A8A85]">
                      Formspree · Direct
                    </span>
                    <MagneticCTA>
                      <button
                        type="submit"
                        disabled={state.submitting}
                        className="inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-[#FF5B2E] px-6 text-sm font-semibold text-[#0B0B0C] transition-opacity hover:opacity-90 active:scale-[0.98] disabled:opacity-60"
                      >
                        <span>{state.submitting ? 'Sending...' : 'Send Message'}</span>
                        <Send className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </MagneticCTA>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
