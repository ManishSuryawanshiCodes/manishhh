import { useEffect, useState } from 'react'
import { Command, FileDown, Menu, Moon, Sun, X } from 'lucide-react'
import { personalInfo } from '../../data/personal'
import type { ThemeMode } from '../../hooks/useTheme'

interface NavbarProps {
  theme: ThemeMode
  onToggleTheme: () => void
  onOpenCommandPalette: () => void
}

const navLinks = [
  { label: 'Work', href: '#work' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]

export function Navbar({
  theme,
  onToggleTheme,
  onOpenCommandPalette,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileOpen) setMobileOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [mobileOpen])

  return (
    <header className="fixed top-0 right-0 left-0 z-40 px-4 pt-3.5 sm:px-6 lg:px-10">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-[#2563EB] focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>

      <nav
        aria-label="Primary navigation"
        className={`mx-auto flex max-w-[1280px] items-center justify-between rounded-2xl px-4 py-2 transition-all duration-200 sm:px-5 ${
          scrolled
            ? 'studio-glass'
            : 'border border-[var(--border-subtle)] bg-[var(--bg-glass)] backdrop-blur-md'
        }`}
      >
        <a
          href="#top"
          className="font-display inline-flex min-h-[44px] items-center gap-2 text-lg font-bold tracking-tight text-[var(--ink-primary)] transition-opacity hover:opacity-80"
        >
          <span>Manish</span>
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full bg-[#2563EB] dark:bg-[#60A5FA]"
          />
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="inline-flex min-h-[44px] items-center rounded-xl px-3.5 text-sm font-medium text-[var(--ink-secondary)] transition-colors hover:bg-[var(--bg-secondary)] hover:text-[var(--ink-primary)]"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-2 md:flex">
          <button
            type="button"
            onClick={onOpenCommandPalette}
            aria-label="Open quick command palette"
            className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 text-xs font-medium text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
          >
            <Command className="h-3.5 w-3.5" aria-hidden="true" />
            <kbd className="font-mono-tabular text-[11px]">⌘K</kbd>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
            className="inline-flex min-h-[42px] min-w-[42px] items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--ink-primary)] transition-colors hover:border-[var(--border-strong)]"
          >
            {theme === 'light' ? (
              <Moon className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Sun className="h-4 w-4 text-[#F59E0B]" aria-hidden="true" />
            )}
          </button>

          <a
            href={personalInfo.resumePath}
            download="Manish_Suryawanshi_Resume.pdf"
            className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#2563EB] px-4 text-xs font-semibold text-white shadow-sm transition-transform duration-150 hover:bg-[#1D4ED8] active:scale-[0.98] dark:bg-[#60A5FA] dark:text-[#0B0E17] dark:hover:bg-[#93C5FD]"
          >
            <FileDown className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Resume</span>
          </a>
        </div>

        <div className="flex items-center gap-1.5 md:hidden">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--ink-primary)]"
          >
            {theme === 'light' ? (
              <Moon className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Sun className="h-4 w-4 text-[#F59E0B]" aria-hidden="true" />
            )}
          </button>
          <button
            type="button"
            onClick={onOpenCommandPalette}
            aria-label="Open command palette"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--ink-primary)]"
          >
            <Command className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-panel"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--ink-primary)]"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div
          id="mobile-nav-panel"
          className="studio-glass mx-auto mt-2 max-w-[1280px] rounded-2xl p-4 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {navLinks.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[44px] items-center rounded-xl px-3 text-base font-medium text-[var(--ink-primary)] hover:bg-[var(--bg-secondary)]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-3 border-t border-[var(--border-subtle)] pt-3">
            <a
              href={personalInfo.resumePath}
              download="Manish_Suryawanshi_Resume.pdf"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-4 text-sm font-semibold text-white dark:bg-[#60A5FA] dark:text-[#0B0E17]"
            >
              <FileDown className="h-4 w-4" aria-hidden="true" />
              <span>Download Resume</span>
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
