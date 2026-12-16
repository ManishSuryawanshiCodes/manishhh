import { useState } from 'react'
import { ArrowUp } from 'lucide-react'
import { personalInfo } from '../../data/personal'

const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {
  const [easterAck, setEasterAck] = useState(false)

  return (
    <footer className="relative border-t border-[rgba(237,234,227,0.09)] bg-[#0B0B0C] py-8">
      <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-4 px-5 sm:flex-row sm:items-center sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-center gap-3">
          <p className="font-mono-tabular text-xs text-[#8A8A85]">
            © {CURRENT_YEAR} {personalInfo.fullName} · {personalInfo.location}
          </p>
          <button
            type="button"
            onClick={() => setEasterAck((prev) => !prev)}
            className="font-mono-tabular min-h-[36px] text-xs text-[#8A8A85] transition-colors hover:text-[#FF5B2E]"
            title="Former 3D mascot status"
          >
            {easterAck ? '[RobotExpressive.glb → /dev/null]' : '[v1_bot: retired]'}
          </button>
        </div>

        <a
          href="#top"
          className="inline-flex min-h-[44px] items-center gap-2 text-xs font-medium text-[#8A8A85] transition-colors hover:text-[#EDEAE3]"
        >
          <span>Back to top</span>
          <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </footer>
  )
}
