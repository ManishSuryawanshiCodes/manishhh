import { useEffect, useMemo, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import {
  ArrowUpRight,
  Check,
  Copy,
  FileDown,
  FolderGit2,
  Hash,
  Search,
  X,
} from 'lucide-react'
import { personalInfo } from '../../data/personal'
import { flagshipProjects } from '../../data/projects'

interface CommandPaletteProps {
  isOpen: boolean
  onClose: () => void
}

interface CommandItem {
  id: string
  label: string
  group: 'Navigation' | 'Case Studies' | 'Actions'
  meta?: string
  perform: () => void
}

export function CommandPalette({ isOpen, onClose }: CommandPaletteProps) {
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const [copiedId, setCopiedId] = useState<string | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const dialogRef = useRef<HTMLDivElement>(null)
  const previousFocusRef = useRef<HTMLElement | null>(null)

  const navigate = useNavigate()
  const location = useLocation()

  const items = useMemo<CommandItem[]>(() => {
    const jumpTo = (hash: string) => {
      onClose()
      if (location.pathname !== '/') {
        navigate(`/${hash}`)
        return
      }
      document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' })
    }

    const copyText = async (id: string, value: string) => {
      try {
        await navigator.clipboard.writeText(value)
        setCopiedId(id)
        window.setTimeout(() => setCopiedId(null), 1600)
      } catch {
        onClose()
      }
    }

    return [
      {
        id: 'nav-work',
        label: 'Selected Work',
        group: 'Navigation',
        meta: '#work',
        perform: () => jumpTo('#work'),
      },
      {
        id: 'nav-numbers',
        label: 'By the Numbers',
        group: 'Navigation',
        meta: '#numbers',
        perform: () => jumpTo('#numbers'),
      },
      {
        id: 'nav-experience',
        label: 'Experience & Credentials',
        group: 'Navigation',
        meta: '#experience',
        perform: () => jumpTo('#experience'),
      },
      {
        id: 'nav-skills',
        label: 'Core Stack',
        group: 'Navigation',
        meta: '#skills',
        perform: () => jumpTo('#skills'),
      },
      {
        id: 'nav-contact',
        label: 'Contact',
        group: 'Navigation',
        meta: '#contact',
        perform: () => jumpTo('#contact'),
      },
      ...flagshipProjects.map((project) => ({
        id: `project-${project.id}`,
        label: project.title,
        group: 'Case Studies' as const,
        meta: `/work/${project.slug}`,
        perform: () => {
          onClose()
          navigate(`/work/${project.slug}`)
        },
      })),
      {
        id: 'action-resume',
        label: 'Download Resume PDF',
        group: 'Actions',
        meta: 'PDF',
        perform: () => {
          const link = document.createElement('a')
          link.href = personalInfo.resumePath
          link.download = 'Manish_Suryawanshi_Resume.pdf'
          link.click()
          onClose()
        },
      },
      {
        id: 'action-copy-email',
        label: 'Copy Email Address',
        group: 'Actions',
        meta: personalInfo.email,
        perform: () => {
          void copyText('action-copy-email', personalInfo.email)
        },
      },
      {
        id: 'action-copy-phone',
        label: 'Copy Phone Number',
        group: 'Actions',
        meta: personalInfo.phone,
        perform: () => {
          void copyText('action-copy-phone', personalInfo.phone)
        },
      },
      {
        id: 'action-github',
        label: 'Open GitHub Profile',
        group: 'Actions',
        meta: 'External',
        perform: () => {
          window.open(personalInfo.githubUrl, '_blank', 'noopener,noreferrer')
          onClose()
        },
      },
      {
        id: 'action-linkedin',
        label: 'Open LinkedIn Profile',
        group: 'Actions',
        meta: 'External',
        perform: () => {
          window.open(personalInfo.linkedinUrl, '_blank', 'noopener,noreferrer')
          onClose()
        },
      },
    ]
  }, [location.pathname, navigate, onClose])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return items
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        (item.meta?.toLowerCase().includes(q) ?? false),
    )
  }, [items, query])

  useEffect(() => {
    if (!isOpen) return
    previousFocusRef.current = document.activeElement as HTMLElement | null
    requestAnimationFrame(() => inputRef.current?.focus())
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
      previousFocusRef.current?.focus()
    }
  }, [isOpen])

  if (!isOpen) return null

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Tab' && dialogRef.current) {
      const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input, [tabindex]:not([tabindex="-1"])',
      )
      if (focusables.length > 0) {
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
      return
    }
    if (e.key === 'Escape') {
      e.preventDefault()
      onClose()
      return
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActiveIndex((prev) =>
        filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0,
      )
    } else if (e.key === 'Enter' && filtered[activeIndex]) {
      e.preventDefault()
      filtered[activeIndex].perform()
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Quick command palette"
      onKeyDown={handleKeyDown}
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 px-4 pt-[12vh]"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-[rgba(237,234,227,0.14)] bg-[#141416] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[rgba(237,234,227,0.09)] px-4 py-3">
          <Search className="h-4 w-4 shrink-0 text-[#8A8A85]" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setActiveIndex(0)
            }}
            placeholder="Jump to section, open case study, or copy contact..."
            aria-label="Search commands"
            className="w-full bg-transparent text-sm text-[#EDEAE3] placeholder:text-[#8A8A85] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-lg text-[#8A8A85] hover:bg-[#0B0B0C] hover:text-[#EDEAE3]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <ul
          role="listbox"
          aria-label="Available commands"
          className="max-h-[360px] overflow-y-auto p-2"
        >
          {filtered.length === 0 ? (
            <li className="px-3 py-6 text-center text-sm text-[#8A8A85]">
              No matching commands for &ldquo;{query}&rdquo;.
            </li>
          ) : (
            filtered.map((item, index) => {
              const isSelected = index === activeIndex
              const isCopied = copiedId === item.id
              return (
                <li key={item.id} role="option" aria-selected={isSelected}>
                  <button
                    type="button"
                    onMouseEnter={() => setActiveIndex(index)}
                    onClick={item.perform}
                    className={`flex min-h-[44px] w-full items-center justify-between gap-3 rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                      isSelected
                        ? 'bg-[#0B0B0C] text-[#EDEAE3]'
                        : 'text-[#8A8A85] hover:bg-[#0B0B0C]/60'
                    }`}
                  >
                    <span className="flex items-center gap-2.5 truncate">
                      {item.group === 'Navigation' && (
                        <Hash className="h-3.5 w-3.5 shrink-0 text-[#FF5B2E]" aria-hidden="true" />
                      )}
                      {item.group === 'Case Studies' && (
                        <FolderGit2 className="h-3.5 w-3.5 shrink-0 text-[#FF5B2E]" aria-hidden="true" />
                      )}
                      {item.group === 'Actions' &&
                        (item.id.includes('copy') ? (
                          isCopied ? (
                            <Check className="h-3.5 w-3.5 shrink-0 text-[#FF5B2E]" aria-hidden="true" />
                          ) : (
                            <Copy className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          )
                        ) : item.id === 'action-resume' ? (
                          <FileDown className="h-3.5 w-3.5 shrink-0 text-[#FF5B2E]" aria-hidden="true" />
                        ) : (
                          <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        ))}
                      <span className="truncate font-medium">
                        {isCopied ? 'Copied to clipboard' : item.label}
                      </span>
                    </span>

                    {item.meta && (
                      <span className="font-mono-tabular shrink-0 text-[11px] text-[#8A8A85]">
                        {item.meta}
                      </span>
                    )}
                  </button>
                </li>
              )
            })
          )}
        </ul>

        <div className="flex items-center justify-between border-t border-[rgba(237,234,227,0.09)] bg-[#0B0B0C] px-4 py-2 text-[11px] text-[#8A8A85]">
          <span>↑ ↓ navigate · Enter select</span>
          <span className="font-mono-tabular">Esc close</span>
        </div>
      </div>
    </div>
  )
}
