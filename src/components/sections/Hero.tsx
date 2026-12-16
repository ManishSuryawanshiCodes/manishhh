import { motion } from 'framer-motion'
import { ArrowDownRight, FileDown } from 'lucide-react'
import { personalInfo } from '../../data/personal'
import { MagneticCTA } from '../motion/MotionPrimitives'

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative flex min-h-[92svh] items-center pt-28 pb-16 sm:pt-32 sm:pb-20"
    >
      <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
              className="studio-card inline-flex items-center gap-2.5 rounded-full px-3.5 py-1.5"
            >
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-[#FF5B2E]"
              />
              <span className="font-mono-tabular text-xs font-medium text-[#EDEAE3]">
                {personalInfo.availability} · Pune
              </span>
            </motion.div>

            <motion.h1
              id="hero-heading"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.52, delay: 0.05, ease: EASE_OUT_EXPO }}
              className="font-display mt-6 text-[clamp(2.75rem,5.8vw,5.25rem)] leading-[0.96] font-bold tracking-[-0.035em] text-[#EDEAE3]"
            >
              Full-Stack &amp;{' '}
              <span className="font-serif-accent font-normal text-[#FF5B2E]">
                GenAI
              </span>{' '}
              Systems
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.1, ease: EASE_OUT_EXPO }}
              className="mt-4 text-base font-medium text-[#EDEAE3] sm:text-lg"
            >
              {personalInfo.fullName} — {personalInfo.role}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.14, ease: EASE_OUT_EXPO }}
              className="mt-3 max-w-[46ch] text-base leading-relaxed text-[#8A8A85]"
            >
              {personalInfo.heroSummary}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.18, ease: EASE_OUT_EXPO }}
              className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <MagneticCTA>
                <a
                  href="#work"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-[#FF5B2E] px-6 text-sm font-semibold text-[#0B0B0C] transition-transform duration-150 hover:opacity-90 active:scale-[0.98] sm:w-auto"
                >
                  <span>Explore Work</span>
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </MagneticCTA>

              <a
                href={personalInfo.resumePath}
                download="Manish_Suryawanshi_Resume.pdf"
                className="studio-card inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg px-6 text-sm font-semibold text-[#EDEAE3] transition-colors hover:border-[rgba(237,234,227,0.22)]"
              >
                <FileDown className="h-4 w-4 text-[#FF5B2E]" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </motion.div>

            <motion.dl
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.22, ease: EASE_OUT_EXPO }}
              className="studio-card mt-10 grid grid-cols-2 overflow-hidden rounded-xl sm:grid-cols-4"
            >
              {personalInfo.heroTelemetry.map((metric, index) => (
                <div
                  key={metric.label}
                  className={`px-4 py-3.5 ${
                    index % 2 === 1 ? 'border-l border-[rgba(237,234,227,0.09)]' : ''
                  } ${
                    index >= 2
                      ? 'border-t border-[rgba(237,234,227,0.09)] sm:border-t-0 sm:border-l'
                      : ''
                  }`}
                >
                  <dt className="font-mono-tabular text-[11px] font-medium text-[#8A8A85]">
                    {metric.label}
                  </dt>
                  <dd className="font-mono-tabular mt-1 text-lg font-semibold text-[#EDEAE3]">
                    {metric.value}
                  </dd>
                </div>
              ))}
            </motion.dl>
          </div>
        </div>
      </div>
    </section>
  )
}
