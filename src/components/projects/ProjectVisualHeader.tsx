import { BookOpen, Coffee, QrCode, Radio, ShieldCheck, Sparkles } from 'lucide-react'

interface ProjectVisualHeaderProps {
  projectId: string
}

export function ProjectVisualHeader({ projectId }: ProjectVisualHeaderProps) {
  switch (projectId) {
    case 'rag-mca-assistant':
      return (
        <div
          aria-hidden="true"
          className="relative flex h-40 w-full items-center justify-between gap-2 overflow-hidden rounded-t-2xl border-b border-[var(--border-subtle)] bg-gradient-to-br from-[#2563EB]/[0.08] via-[#6366F1]/[0.05] to-transparent px-5"
        >
          <div className="flex flex-col gap-2">
            <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] px-2.5 py-1.5 shadow-xs">
              <span className="font-mono-tabular text-[10px] font-medium text-[var(--ink-secondary)]">
                PDF Chunks (512t)
              </span>
            </div>
            <div className="rounded-lg border border-[#2563EB]/30 bg-[#2563EB]/10 px-2.5 py-1.5">
              <span className="font-mono-tabular text-[10px] font-semibold text-[#2563EB] dark:text-[#60A5FA]">
                ChromaDB Cosine
              </span>
            </div>
          </div>

          <div className="h-[1px] flex-1 bg-gradient-to-r from-[#2563EB]/40 to-[#6366F1]/50" />

          <div className="w-40 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-2.5 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#2563EB] dark:text-[#60A5FA]">
                <Sparkles className="h-3 w-3" />
                Grounded
              </span>
              <span className="font-mono-tabular text-[10px] text-[#D97706] dark:text-[#F59E0B]">
                740ms
              </span>
            </div>
            <div className="mt-2 space-y-1">
              <div className="h-1.5 w-full rounded-full bg-[var(--bg-secondary)]" />
              <div className="h-1.5 w-4/5 rounded-full bg-[var(--bg-secondary)]" />
            </div>
            <div className="mt-2 inline-block rounded bg-[var(--bg-secondary)] px-1.5 py-0.5 font-mono text-[9px] text-[var(--ink-secondary)]">
              cite: syllabus_p14
            </div>
          </div>
        </div>
      )

    case 'coffee-house-pos':
      return (
        <div
          aria-hidden="true"
          className="relative flex h-40 w-full items-center justify-center gap-3 overflow-hidden rounded-t-2xl border-b border-[var(--border-subtle)] bg-gradient-to-br from-[#F59E0B]/[0.1] via-[#2563EB]/[0.05] to-transparent px-5"
        >
          <div className="w-44 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-3 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-[var(--ink-primary)]">
                <Coffee className="h-3 w-3 text-[#D97706] dark:text-[#F59E0B]" />
                BOT #14
              </span>
              <span className="rounded bg-[#F59E0B]/15 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-[#D97706] dark:text-[#F59E0B]">
                03:18 SLA
              </span>
            </div>
            <div className="mt-2 space-y-1 font-mono text-[10px] text-[var(--ink-secondary)]">
              <div className="flex justify-between">
                <span>2x Iced Mocha</span>
                <span>₹320</span>
              </div>
              <div className="flex justify-between">
                <span>1x Peri Fries (KOT)</span>
                <span>₹140</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] px-2.5 py-1.5 font-mono text-[10px] font-medium text-[var(--ink-primary)] shadow-xs">
              68-Item Menu
            </div>
            <div className="rounded-lg border border-[#2563EB]/30 bg-[#2563EB]/10 px-2.5 py-1.5 font-mono text-[10px] font-semibold text-[#2563EB] dark:text-[#60A5FA]">
              80mm Thermal
            </div>
          </div>
        </div>
      )

    case 'bookzone-pos':
      return (
        <div
          aria-hidden="true"
          className="relative flex h-40 w-full items-center justify-between gap-3 overflow-hidden rounded-t-2xl border-b border-[var(--border-subtle)] bg-gradient-to-br from-[#2563EB]/[0.09] via-transparent to-[#6366F1]/[0.06] px-5"
        >
          <div className="w-44 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-3 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-[var(--ink-primary)]">
                <BookOpen className="h-3 w-3 text-[#2563EB] dark:text-[#60A5FA]" />
                ISBN-13
              </span>
              <span className="font-mono-tabular text-[9px] font-semibold text-[#2563EB] dark:text-[#60A5FA]">
                12/12 PASS
              </span>
            </div>
            <div className="mt-2.5 flex h-7 items-end gap-[2px] rounded bg-[var(--bg-secondary)] px-2 py-1">
              {[3, 1, 2, 4, 1, 3, 2, 1, 4, 2, 1, 3, 2, 4, 1, 2].map((w, idx) => (
                <span
                  key={idx}
                  className="h-full bg-[var(--ink-primary)]/80"
                  style={{ width: `${w * 2}px` }}
                />
              ))}
            </div>
            <div className="mt-1.5 font-mono text-[9px] text-[var(--ink-secondary)]">
              978-93-5821-014-7
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] px-2.5 py-1.5 font-mono text-[10px] text-[var(--ink-primary)] shadow-xs">
              UUIDv7 Sync
            </div>
            <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] px-2.5 py-1.5 font-mono text-[10px] text-[var(--ink-secondary)] shadow-xs">
              A4 GST PDF
            </div>
          </div>
        </div>
      )

    case 'april-ecosystem':
      return (
        <div
          aria-hidden="true"
          className="relative flex h-40 w-full items-center justify-center gap-3 overflow-hidden rounded-t-2xl border-b border-[var(--border-subtle)] bg-gradient-to-br from-[#6366F1]/[0.1] via-[#2563EB]/[0.05] to-transparent px-5"
        >
          <div className="w-56 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-3 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#2563EB] dark:text-[#60A5FA]">
                <ShieldCheck className="h-3.5 w-3.5" />
                AES-256 Vault
              </span>
              <span className="font-mono-tabular text-[10px] text-[#D97706] dark:text-[#F59E0B]">
                &lt;50ms
              </span>
            </div>
            <div className="mt-2 rounded-lg bg-[var(--bg-secondary)] px-2.5 py-1.5 font-mono text-[10px] text-[var(--ink-primary)]">
              &ldquo;Coffee 180 &amp; run 5km&rdquo;
            </div>
            <div className="mt-2 flex gap-1.5">
              <span className="rounded bg-[#2563EB]/12 px-1.5 py-0.5 font-mono text-[9px] font-medium text-[#2563EB] dark:text-[#60A5FA]">
                Expense: ₹180
              </span>
              <span className="rounded bg-[#F59E0B]/15 px-1.5 py-0.5 font-mono text-[9px] font-medium text-[#D97706] dark:text-[#F59E0B]">
                Health: 5km
              </span>
            </div>
          </div>
        </div>
      )

    case 'des-connect':
      return (
        <div
          aria-hidden="true"
          className="relative flex h-40 w-full items-center justify-center overflow-hidden rounded-t-2xl border-b border-[var(--border-subtle)] bg-gradient-to-br from-[#2563EB]/[0.08] via-transparent to-[#6366F1]/[0.08] px-5"
        >
          <div className="w-60 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-3 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold text-[var(--ink-primary)]">
                <Radio className="h-3 w-3 text-[#2563EB] dark:text-[#60A5FA]" />
                WebSocket Stream
              </span>
              <span className="rounded-full bg-[#2563EB]/12 px-2 py-0.5 font-mono text-[9px] font-medium text-[#2563EB] dark:text-[#60A5FA]">
                RBAC JWT
              </span>
            </div>
            <div className="mt-2.5 space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#F59E0B]" />
                <div className="h-2 w-4/5 rounded-full bg-[var(--bg-secondary)]" />
              </div>
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#2563EB] dark:bg-[#60A5FA]" />
                <div className="h-2 w-3/5 rounded-full bg-[var(--bg-secondary)]" />
              </div>
            </div>
          </div>
        </div>
      )

    default:
      return (
        <div
          aria-hidden="true"
          className="relative flex h-40 w-full items-center justify-center gap-3 overflow-hidden rounded-t-2xl border-b border-[var(--border-subtle)] bg-gradient-to-br from-[#F59E0B]/[0.08] via-[#2563EB]/[0.06] to-transparent px-5"
        >
          <div className="flex w-56 items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-3 shadow-sm">
            <div>
              <span className="font-mono text-[10px] font-semibold text-[#2563EB] dark:text-[#60A5FA]">
                1,000+ PASSES
              </span>
              <div className="mt-1 text-xs font-bold text-[var(--ink-primary)]">
                Gate Verify &lt;1s
              </div>
              <div className="mt-1 font-mono text-[9px] text-[var(--ink-secondary)]">
                SHA-256 Signed
              </div>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--ink-primary)]">
              <QrCode className="h-7 w-7" />
            </div>
          </div>
        </div>
      )
  }
}
