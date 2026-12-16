import { ArrowUp } from 'lucide-react'
import { personalInfo } from '../../data/personal'

const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="relative border-t border-[var(--border-subtle)] bg-[var(--bg-card)]/70 py-8 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-4 px-5 sm:flex-row sm:items-center sm:px-8 lg:px-12">
        <p className="font-mono-tabular text-xs text-[var(--ink-secondary)]">
          © {CURRENT_YEAR} {personalInfo.fullName} · {personalInfo.location}
        </p>

        <a
          href="#top"
          className="inline-flex min-h-[44px] items-center gap-2 text-xs font-semibold text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink-primary)]"
        >
          <span>Back to top</span>
          <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </footer>
  )
}
