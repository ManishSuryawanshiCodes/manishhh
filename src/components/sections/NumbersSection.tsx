import { CountUpMetric, Reveal } from '../motion/MotionPrimitives'

const NUMBERS = [
  {
    id: 'rag-latency',
    label: 'ChromaDB Vector Lookup',
    note: 'Cosine top-K retrieval over MCA PDFs',
    prefix: '<',
    target: 800,
    suffix: 'ms',
    decimals: 0,
    formatCommas: false,
  },
  {
    id: 'batuz-admin',
    label: 'Manual Admin Cut',
    note: 'Batuz India n8n + Notion onboarding',
    prefix: '',
    target: 40,
    suffix: '%',
    decimals: 0,
    formatCommas: false,
  },
  {
    id: 'soularc-users',
    label: 'Event Passes Issued',
    note: 'Soularc QR check-in portal',
    prefix: '',
    target: 1000,
    suffix: '+',
    decimals: 0,
    formatCommas: true,
  },
  {
    id: 'bcs-cgpa',
    label: 'B.Sc Computer Science',
    note: 'The New College, Shivaji Univ.',
    prefix: '',
    target: 9.0,
    suffix: ' CGPA',
    decimals: 1,
    formatCommas: false,
  },
]

export function NumbersSection() {
  return (
    <section
      id="numbers"
      aria-labelledby="numbers-heading"
      className="relative border-t border-[rgba(237,234,227,0.09)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 pb-10 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono-tabular text-xs tracking-[0.12em] text-[#8A8A85] uppercase">
                Verified Benchmarks
              </span>
              <h2
                id="numbers-heading"
                className="font-display mt-2 text-3xl font-bold tracking-[-0.03em] text-[#EDEAE3] sm:text-5xl"
              >
                By the{' '}
                <span className="font-serif-accent font-normal text-[#FF5B2E]">
                  Numbers
                </span>
              </h2>
            </div>
          </div>
        </Reveal>

        <dl className="grid grid-cols-1 divide-y divide-[rgba(237,234,227,0.09)] overflow-hidden rounded-2xl border border-[rgba(237,234,227,0.09)] bg-[#141416] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4">
          {NUMBERS.map((item, idx) => (
            <Reveal
              key={item.id}
              delay={idx * 0.05}
              className={`p-6 sm:p-7 ${
                idx % 2 === 1 ? 'sm:border-l sm:border-[rgba(237,234,227,0.09)]' : ''
              } ${
                idx >= 2
                  ? 'sm:border-t sm:border-[rgba(237,234,227,0.09)] lg:border-t-0 lg:border-l'
                  : ''
              }`}
            >
              <dt className="font-mono-tabular text-xs text-[#8A8A85] uppercase">
                {item.label}
              </dt>
              <dd className="font-display mt-3 text-4xl font-bold tracking-tight text-[#EDEAE3] sm:text-5xl">
                <CountUpMetric
                  prefix={item.prefix}
                  target={item.target}
                  suffix={item.suffix}
                  decimals={item.decimals}
                  formatCommas={item.formatCommas}
                />
              </dd>
              <dd className="font-mono-tabular mt-3 text-xs text-[#8A8A85]">
                {item.note}
              </dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  )
}
