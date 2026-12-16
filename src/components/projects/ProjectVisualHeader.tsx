import { BookOpen, Coffee, QrCode, Radio, ShieldCheck, Sparkles } from 'lucide-react'

interface ProjectVisualHeaderProps {
  projectId: string
  variant?: 'card' | 'hero'
}

export function ProjectVisualHeader({
  projectId,
  variant = 'card',
}: ProjectVisualHeaderProps) {
  const heightClass = variant === 'hero' ? 'h-64 sm:h-80 rounded-2xl border' : 'h-44 rounded-t-xl border-b'

  switch (projectId) {
    case 'rag-mca-assistant':
      return (
        <div
          aria-hidden="true"
          className={`relative flex w-full items-center justify-between gap-3 overflow-hidden border-[rgba(237,234,227,0.09)] bg-[#141416] px-5 sm:px-7 ${heightClass}`}
        >
          <div className="flex flex-col gap-2">
            <div className="rounded-lg border border-[rgba(237,234,227,0.12)] bg-[#0B0B0C] px-3 py-1.5">
              <span className="font-mono-tabular text-[11px] text-[#8A8A85]">
                PDF Chunks (512t)
              </span>
            </div>
            <div className="rounded-lg border border-[#FF5B2E]/40 bg-[#FF5B2E]/10 px-3 py-1.5">
              <span className="font-mono-tabular text-[11px] font-medium text-[#FF5B2E]">
                ChromaDB Cosine
              </span>
            </div>
          </div>

          <div className="h-[1px] flex-1 bg-[rgba(237,234,227,0.16)]" />

          <div className="w-44 rounded-xl border border-[rgba(237,234,227,0.12)] bg-[#0B0B0C] p-3 sm:w-52">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#EDEAE3]">
                <Sparkles className="h-3.5 w-3.5 text-[#FF5B2E]" />
                Grounded QA
              </span>
              <span className="font-mono-tabular text-[11px] text-[#FF5B2E]">
                740ms
              </span>
            </div>
            <div className="mt-2.5 space-y-1.5">
              <div className="h-1.5 w-full rounded-full bg-[rgba(237,234,227,0.14)]" />
              <div className="h-1.5 w-4/5 rounded-full bg-[rgba(237,234,227,0.1)]" />
            </div>
            <div className="mt-2.5 inline-block rounded border border-[rgba(237,234,227,0.1)] bg-[#141416] px-2 py-0.5 font-mono text-[10px] text-[#8A8A85]">
              cite: syllabus_p14
            </div>
          </div>
        </div>
      )

    case 'coffee-house-pos':
      return (
        <div
          aria-hidden="true"
          className={`relative flex w-full items-center justify-center gap-4 overflow-hidden border-[rgba(237,234,227,0.09)] bg-[#141416] px-5 sm:px-7 ${heightClass}`}
        >
          <div className="w-48 rounded-xl border border-[rgba(237,234,227,0.12)] bg-[#0B0B0C] p-3.5 sm:w-56">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#EDEAE3]">
                <Coffee className="h-3.5 w-3.5 text-[#FF5B2E]" />
                BOT #14
              </span>
              <span className="rounded border border-[#FF5B2E]/35 bg-[#FF5B2E]/10 px-1.5 py-0.5 font-mono text-[10px] text-[#FF5B2E]">
                03:18 SLA
              </span>
            </div>
            <div className="mt-3 space-y-1.5 font-mono text-[11px] text-[#8A8A85]">
              <div className="flex justify-between">
                <span>2x Iced Mocha</span>
                <span className="text-[#EDEAE3]">₹320</span>
              </div>
              <div className="flex justify-between">
                <span>1x Peri Fries (KOT)</span>
                <span className="text-[#EDEAE3]">₹140</span>
              </div>
            </div>
          </div>

          <div className="hidden flex-col gap-2 sm:flex">
            <div className="rounded-lg border border-[rgba(237,234,227,0.12)] bg-[#0B0B0C] px-3 py-1.5 font-mono text-[11px] text-[#EDEAE3]">
              68-Item Menu
            </div>
            <div className="rounded-lg border border-[#FF5B2E]/35 bg-[#FF5B2E]/10 px-3 py-1.5 font-mono text-[11px] text-[#FF5B2E]">
              80mm Thermal
            </div>
          </div>
        </div>
      )

    case 'bookzone-pos':
      return (
        <div
          aria-hidden="true"
          className={`relative flex w-full items-center justify-between gap-4 overflow-hidden border-[rgba(237,234,227,0.09)] bg-[#141416] px-5 sm:px-7 ${heightClass}`}
        >
          <div className="w-48 rounded-xl border border-[rgba(237,234,227,0.12)] bg-[#0B0B0C] p-3.5 sm:w-56">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#EDEAE3]">
                <BookOpen className="h-3.5 w-3.5 text-[#FF5B2E]" />
                ISBN-13
              </span>
              <span className="font-mono-tabular text-[10px] font-medium text-[#FF5B2E]">
                12/12 PASS
              </span>
            </div>
            <div className="mt-2.5 flex h-8 items-end gap-[2px] rounded bg-[#141416] px-2.5 py-1.5">
              {[3, 1, 2, 4, 1, 3, 2, 1, 4, 2, 1, 3, 2, 4, 1, 2].map((w, idx) => (
                <span
                  key={idx}
                  className="h-full bg-[#EDEAE3]/80"
                  style={{ width: `${w * 2}px` }}
                />
              ))}
            </div>
            <div className="mt-2 font-mono text-[10px] text-[#8A8A85]">
              978-93-5821-014-7
            </div>
          </div>

          <div className="hidden flex-col gap-2 sm:flex">
            <div className="rounded-lg border border-[rgba(237,234,227,0.12)] bg-[#0B0B0C] px-3 py-1.5 font-mono text-[11px] text-[#EDEAE3]">
              UUIDv7 Sync
            </div>
            <div className="rounded-lg border border-[rgba(237,234,227,0.12)] bg-[#0B0B0C] px-3 py-1.5 font-mono text-[11px] text-[#8A8A85]">
              A4 GST PDF
            </div>
          </div>
        </div>
      )

    case 'april-ecosystem':
      return (
        <div
          aria-hidden="true"
          className={`relative flex w-full items-center justify-center overflow-hidden border-[rgba(237,234,227,0.09)] bg-[#141416] px-5 sm:px-7 ${heightClass}`}
        >
          <div className="w-60 rounded-xl border border-[rgba(237,234,227,0.12)] bg-[#0B0B0C] p-3.5 sm:w-64">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#EDEAE3]">
                <ShieldCheck className="h-3.5 w-3.5 text-[#FF5B2E]" />
                AES-256 Vault
              </span>
              <span className="font-mono-tabular text-[11px] text-[#FF5B2E]">
                &lt;50ms
              </span>
            </div>
            <div className="mt-2.5 rounded-lg border border-[rgba(237,234,227,0.09)] bg-[#141416] px-3 py-1.5 font-mono text-[11px] text-[#EDEAE3]">
              &ldquo;Coffee 180 &amp; run 5km&rdquo;
            </div>
            <div className="mt-2.5 flex gap-2">
              <span className="rounded border border-[#FF5B2E]/35 bg-[#FF5B2E]/10 px-2 py-0.5 font-mono text-[10px] text-[#FF5B2E]">
                Expense: ₹180
              </span>
              <span className="rounded border border-[rgba(237,234,227,0.12)] bg-[#141416] px-2 py-0.5 font-mono text-[10px] text-[#8A8A85]">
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
          className={`relative flex w-full items-center justify-center overflow-hidden border-[rgba(237,234,227,0.09)] bg-[#141416] px-5 sm:px-7 ${heightClass}`}
        >
          <div className="w-60 rounded-xl border border-[rgba(237,234,227,0.12)] bg-[#0B0B0C] p-3.5 sm:w-64">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#EDEAE3]">
                <Radio className="h-3.5 w-3.5 text-[#FF5B2E]" />
                WebSocket Stream
              </span>
              <span className="rounded border border-[rgba(237,234,227,0.12)] bg-[#141416] px-2 py-0.5 font-mono text-[10px] text-[#8A8A85]">
                RBAC JWT
              </span>
            </div>
            <div className="mt-3 space-y-2">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#FF5B2E]" />
                <div className="h-2 w-4/5 rounded-full bg-[rgba(237,234,227,0.14)]" />
              </div>
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#EDEAE3]/50" />
                <div className="h-2 w-3/5 rounded-full bg-[rgba(237,234,227,0.09)]" />
              </div>
            </div>
          </div>
        </div>
      )

    default:
      return (
        <div
          aria-hidden="true"
          className={`relative flex w-full items-center justify-center overflow-hidden border-[rgba(237,234,227,0.09)] bg-[#141416] px-5 sm:px-7 ${heightClass}`}
        >
          <div className="flex w-60 items-center justify-between rounded-xl border border-[rgba(237,234,227,0.12)] bg-[#0B0B0C] p-3.5 sm:w-64">
            <div>
              <span className="font-mono text-[10px] font-medium text-[#FF5B2E]">
                1,000+ PASSES
              </span>
              <div className="mt-1 text-xs font-semibold text-[#EDEAE3]">
                Gate Verify &lt;1s
              </div>
              <div className="mt-1 font-mono text-[10px] text-[#8A8A85]">
                SHA-256 Signed
              </div>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-[rgba(237,234,227,0.12)] bg-[#141416] text-[#EDEAE3]">
              <QrCode className="h-7 w-7" />
            </div>
          </div>
        </div>
      )
  }
}
