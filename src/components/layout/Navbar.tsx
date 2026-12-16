import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { FileDown, Menu, X } from 'lucide-react'
import { personalInfo } from '../../data/personal'

interface NavbarProps {
  onOpenCommandPalette: () => void
}

const navLinks = [
  { label: 'Work', hash: '#work' },
  { label: 'Numbers', hash: '#numbers' },
  { label: 'Experience', hash: '#experience' },
  { label: 'Stack', hash: '#skills' },
  { label: 'Contact', hash: '#contact' },
]

function isAppleDevice(): boolean {
  if (typeof navigator === 'undefined') return false
  return /Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent)
}

export function Navbar({ onOpenCommandPalette }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [isMac] = useState<boolean>(() => isAppleDevice())
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileOpen) {
        setMobileOpen(false)
        menuButtonRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [mobileOpen])

  const handleAnchorClick = (hash: string) => {
    setMobileOpen(false)
    if (location.pathname !== '/') {
      navigate(`/${hash}`)
      return
    }
    document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header className="fixed top-0 right-0 left-0 z-40 border-b border-[rgba(237,234,227,0.09)] bg-[#0B0B0C]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-50 focus:rounded-md focus:bg-[#FF5B2E] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#0B0B0C]"
      >
        Skip to content
      </a>

      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-[64px] max-w-[1280px] items-center justify-between px-5 sm:px-8 lg:px-12"
      >
        <Link
          to="/"
          className="font-display inline-flex min-h-[44px] items-center gap-2 text-lg font-bold tracking-tight text-[#EDEAE3] hover:opacity-85"
        >
          <span>Manish</span>
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#FF5B2E]" />
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((item) => (
            <li key={item.hash}>
              <button
                type="button"
                onClick={() => handleAnchorClick(item.hash)}
                className="inline-flex min-h-[44px] items-center px-3.5 text-sm font-medium text-[#8A8A85] transition-colors hover:text-[#EDEAE3]"
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-2.5 md:flex">
          <button
            type="button"
            onClick={onOpenCommandPalette}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[rgba(237,234,227,0.12)] bg-[#141416] px-3 text-xs font-medium text-[#EDEAE3] transition-colors hover:border-[#FF5B2E]"
          >
            <span className="text-[#8A8A85]">Search</span>
            <span className="sr-only"> commands</span>
            <kbd aria-hidden="true" className="font-mono-tabular text-[11px] text-[#EDEAE3]">
              {isMac ? '⌘K' : 'Ctrl K'}
            </kbd>
          </button>

          <a
            href={personalInfo.resumePath}
            download="Manish_Suryawanshi_Resume.pdf"
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#FF5B2E] px-4 text-xs font-semibold text-[#0B0B0C] transition-opacity hover:opacity-90"
          >
            <FileDown className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Resume</span>
          </a>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={onOpenCommandPalette}
            className="font-mono-tabular inline-flex min-h-[44px] items-center justify-center rounded-lg border border-[rgba(237,234,227,0.12)] bg-[#141416] px-3 text-xs text-[#EDEAE3]"
          >
            <span>{isMac ? '⌘K' : 'Ctrl K'}</span>
            <span className="sr-only"> Search commands</span>
          </button>
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-panel"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[rgba(237,234,227,0.12)] bg-[#141416] text-[#EDEAE3]"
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
          className="border-t border-[rgba(237,234,227,0.09)] bg-[#0B0B0C] px-5 py-4 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {navLinks.map((item) => (
              <li key={item.hash}>
                <button
                  type="button"
                  onClick={() => handleAnchorClick(item.hash)}
                  className="flex min-h-[44px] w-full items-center rounded-lg px-2 text-left text-base font-medium text-[#EDEAE3] hover:bg-[#141416]"
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
          <div className="mt-3 border-t border-[rgba(237,234,227,0.09)] pt-3">
            <a
              href={personalInfo.resumePath}
              download="Manish_Suryawanshi_Resume.pdf"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#FF5B2E] px-4 text-sm font-semibold text-[#0B0B0C]"
            >
              <FileDown className="h-4 w-4" aria-hidden="true" />
              <span>Download Resume PDF</span>
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
