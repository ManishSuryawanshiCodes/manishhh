import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, CheckCircle2, ExternalLink, X } from 'lucide-react'
import type { FlagshipProject } from '../../types/portfolio'

interface CaseStudyDrawerProps {
  project: FlagshipProject | null
  onClose: () => void
}

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const

export function CaseStudyDrawer({ project, onClose }: CaseStudyDrawerProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const drawerRef = useRef<HTMLDivElement>(null)
  const previousFocusRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (project) {
      previousFocusRef.current = document.activeElement as HTMLElement | null
      document.body.style.overflow = 'hidden'
      requestAnimationFrame(() => closeButtonRef.current?.focus())
    } else {
      document.body.style.overflow = ''
      previousFocusRef.current?.focus()
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [project])

  useEffect(() => {
    if (!project) return

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
        return
      }

      if (e.key === 'Tab' && drawerRef.current) {
        const focusables = drawerRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])',
        )
        if (focusables.length === 0) return
        const first = focusables[0]
        const last = focusables[focusables.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [project, onClose])

  const hasValidLiveUrl =
    Boolean(project?.liveUrl) && project?.liveUrl !== '#'

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="drawer-project-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/45 backdrop-blur-sm"
            aria-hidden="true"
          />

          <motion.div
            ref={drawerRef}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.34, ease: EASE_OUT_EXPO }}
            className="relative z-10 flex h-full w-full max-w-2xl flex-col overflow-y-auto border-l border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 shadow-2xl sm:p-8"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-6">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-mono-tabular rounded-md bg-[#2563EB]/10 px-2.5 py-0.5 text-xs font-semibold text-[#2563EB] dark:bg-[#60A5FA]/15 dark:text-[#60A5FA]">
                    {project.category}
                  </span>
                  <span className="font-mono-tabular text-xs text-[var(--ink-secondary)]">
                    {project.period}
                  </span>
                </div>
                <h2
                  id="drawer-project-title"
                  className="font-display mt-3 text-2xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-3xl"
                >
                  {project.title}
                </h2>
                <p className="mt-1 text-sm text-[var(--ink-secondary)]">{project.subtitle}</p>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close case study drawer"
                className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--ink-primary)] transition-colors hover:border-[var(--border-strong)]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-6 space-y-8">
              <dl className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {project.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/60 px-4 py-3.5"
                  >
                    <dt className="font-mono-tabular text-[11px] font-medium text-[var(--ink-secondary)] uppercase">
                      {metric.label}
                    </dt>
                    <dd className="font-mono-tabular mt-1 text-base font-semibold text-[var(--ink-primary)]">
                      {metric.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <section aria-labelledby="drawer-problem-heading">
                <h3
                  id="drawer-problem-heading"
                  className="font-mono-tabular text-xs font-semibold tracking-wide text-[var(--ink-secondary)] uppercase"
                >
                  Problem &amp; Context
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-primary)] sm:text-base">
                  {project.problem}
                </p>
              </section>

              <section aria-labelledby="drawer-arch-heading">
                <h3
                  id="drawer-arch-heading"
                  className="font-mono-tabular text-xs font-semibold tracking-wide text-[var(--ink-secondary)] uppercase"
                >
                  System Architecture
                </h3>
                <ol className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {project.architecture.map((node, index) => (
                    <li
                      key={node.stage}
                      className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/45 p-4"
                    >
                      <div className="flex items-center gap-2">
                        <span className="font-mono-tabular text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA]">
                          0{index + 1}
                        </span>
                        <span className="text-sm font-semibold text-[var(--ink-primary)]">
                          {node.stage}
                        </span>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-[var(--ink-secondary)] sm:text-sm">
                        {node.detail}
                      </p>
                    </li>
                  ))}
                </ol>
              </section>

              <section aria-labelledby="drawer-highlights-heading">
                <h3
                  id="drawer-highlights-heading"
                  className="font-mono-tabular text-xs font-semibold tracking-wide text-[var(--ink-secondary)] uppercase"
                >
                  Implementation Highlights
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--ink-primary)]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB] dark:text-[#60A5FA]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section aria-labelledby="drawer-stack-heading">
                <h3
                  id="drawer-stack-heading"
                  className="font-mono-tabular text-xs font-semibold tracking-wide text-[var(--ink-secondary)] uppercase"
                >
                  Technology Stack
                </h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <li
                      key={tech}
                      className="font-mono-tabular rounded-lg bg-[var(--bg-secondary)] px-3 py-1.5 text-xs font-medium text-[var(--ink-primary)]"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[var(--border-subtle)] pt-6">
              {project.repoUrl ? (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#FF5B2E] px-5 text-sm font-semibold text-[#0B0B0C] transition-transform duration-150 active:scale-[0.98]"
                >
                  <span>View on GitHub</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : (
                <span className="font-mono-tabular inline-flex min-h-[44px] items-center rounded-xl border border-[var(--border-subtle)] px-4 text-xs text-[var(--ink-secondary)]">
                  {project.accessStatus}
                </span>
              )}

              {hasValidLiveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="studio-card inline-flex min-h-[44px] items-center gap-2 rounded-xl px-5 text-sm font-semibold text-[var(--ink-primary)]"
                >
                  <span>Open Live Deployment</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
