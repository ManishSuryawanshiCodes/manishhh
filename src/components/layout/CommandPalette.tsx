import { useEffect, useMemo, useRef, useState } from 'react'
import {
  ArrowUpRight,
  Check,
  Copy,
  FileDown,
  FolderGit2,
  Hash,
  Moon,
  Search,
  Sun,
  X,
} from 'lucide-react'
import { personalInfo } from '../../data/personal'
import { flagshipProjects } from '../../data/projects'
import type { ThemeMode } from '../../hooks/useTheme'
import type { FlagshipProject } from '../../types/portfolio'

interface CommandPaletteProps {
  isOpen: boolean
  theme: ThemeMode
  onToggleTheme: () => void
  onClose: () => void
  onSelectProject: (project: FlagshipProject) => void
}

interface CommandItem {
  id: string
  label: string
  group: 'Navigation' | 'Case Studies' | 'Actions'
  meta?: string
  perform: () => void
}

export function CommandPalette({
  isOpen,
  theme,
  onToggleTheme,
  onClose,
  onSelectProject,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const [copiedId, setCopiedId] = useState<string | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const previousFocusRef = useRef<HTMLElement | null>(null)

  const items = useMemo<CommandItem[]>(() => {
    const jumpTo = (hash: string) => {
      onClose()
      document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' })
    }

    const copyText = async (id: string, value: string) => {
      try {
        await navigator.clipboard.writeText(value)
        setCopiedId(id)
        setTimeout(() => setCopiedId(null), 1600)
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
        id: 'nav-experience',
        label: 'Experience & Education',
        group: 'Navigation',
        meta: '#experience',
        perform: () => jumpTo('#experience'),
      },
      {
        id: 'nav-skills',
        label: 'Skills & Capabilities',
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
        meta: project.metricBadge,
        perform: () => {
          onClose()
          onSelectProject(project)
        },
      })),
      {
        id: 'action-theme',
        label: theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode',
        group: 'Actions',
        meta: 'Theme',
        perform: () => {
          onToggleTheme()
          onClose()
        },
      },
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
        label: 'Open GitHub',
        group: 'Actions',
        meta: 'External',
        perform: () => {
          window.open(personalInfo.githubUrl, '_blank', 'noopener,noreferrer')
          onClose()
        },
      },
      {
        id: 'action-linkedin',
        label: 'Open LinkedIn',
        group: 'Actions',
        meta: 'External',
        perform: () => {
          window.open(personalInfo.linkedinUrl, '_blank', 'noopener,noreferrer')
          onClose()
        },
      },
    ]
  }, [onClose, onSelectProject, onToggleTheme, theme])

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
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/45 px-4 pt-[12vh] backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="studio-glass w-full max-w-xl overflow-hidden rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[var(--border-subtle)] px-4 py-3">
          <Search className="h-4 w-4 shrink-0 text-[var(--ink-secondary)]" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setActiveIndex(0)
            }}
            placeholder="Jump to section, open project, or toggle theme..."
            aria-label="Search commands"
            className="w-full bg-transparent text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-secondary)] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-lg text-[var(--ink-secondary)] hover:bg-[var(--bg-secondary)] hover:text-[var(--ink-primary)]"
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
            <li className="px-3 py-6 text-center text-sm text-[var(--ink-secondary)]">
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
                    className={`flex min-h-[44px] w-full items-center justify-between gap-3 rounded-xl px-3 py-2 text-left text-sm transition-colors ${
                      isSelected
                        ? 'bg-[var(--bg-secondary)] text-[var(--ink-primary)]'
                        : 'text-[var(--ink-secondary)] hover:bg-[var(--bg-secondary)]/60'
                    }`}
                  >
                    <span className="flex items-center gap-2.5 truncate">
                      {item.group === 'Navigation' && (
                        <Hash className="h-3.5 w-3.5 shrink-0 text-[#2563EB] dark:text-[#60A5FA]" aria-hidden="true" />
                      )}
                      {item.group === 'Case Studies' && (
                        <FolderGit2 className="h-3.5 w-3.5 shrink-0 text-[#2563EB] dark:text-[#60A5FA]" aria-hidden="true" />
                      )}
                      {item.group === 'Actions' &&
                        (item.id.includes('copy') ? (
                          isCopied ? (
                            <Check className="h-3.5 w-3.5 shrink-0 text-[#2563EB] dark:text-[#60A5FA]" aria-hidden="true" />
                          ) : (
                            <Copy className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          )
                        ) : item.id === 'action-theme' ? (
                          theme === 'light' ? (
                            <Moon className="h-3.5 w-3.5 shrink-0 text-[#2563EB]" aria-hidden="true" />
                          ) : (
                            <Sun className="h-3.5 w-3.5 shrink-0 text-[#F59E0B]" aria-hidden="true" />
                          )
                        ) : item.id === 'action-resume' ? (
                          <FileDown className="h-3.5 w-3.5 shrink-0 text-[#2563EB] dark:text-[#60A5FA]" aria-hidden="true" />
                        ) : (
                          <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        ))}
                      <span className="truncate font-medium">
                        {isCopied ? 'Copied to clipboard' : item.label}
                      </span>
                    </span>

                    {item.meta && (
                      <span className="font-mono-tabular shrink-0 text-[11px] text-[var(--ink-secondary)]">
                        {item.meta}
                      </span>
                    )}
                  </button>
                </li>
              )
            })
          )}
        </ul>

        <div className="flex items-center justify-between border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]/60 px-4 py-2 text-[11px] text-[var(--ink-secondary)]">
          <span>Use ↑ ↓ to navigate · Enter to select</span>
          <span className="font-mono-tabular">Esc to close</span>
        </div>
      </div>
    </div>
  )
}
