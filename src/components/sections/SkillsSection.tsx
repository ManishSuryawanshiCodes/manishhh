import { motion } from 'framer-motion'
import { BrainCircuit, Code2, Cpu, Database, Globe } from 'lucide-react'
import { skillGroupsData } from '../../data/skills'

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const

const CATEGORY_ICONS = [BrainCircuit, Code2, Globe, Database, Cpu]

export function SkillsSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div>
          <h2
            id="skills-heading"
            className="font-display text-3xl font-bold tracking-[-0.025em] text-[var(--ink-primary)] sm:text-4xl"
          >
            Technical Arsenal
          </h2>
          <p className="mt-2 text-base text-[var(--ink-secondary)]">
            Core stack across GenAI retrieval, offline-first software, and cloud deployments.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skillGroupsData.map((group, index) => {
            const Icon = CATEGORY_ICONS[index % CATEGORY_ICONS.length]
            return (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{
                  duration: 0.4,
                  delay: Math.min(index * 0.04, 0.16),
                  ease: EASE_OUT_EXPO,
                }}
                className={`studio-card rounded-2xl p-6 ${index === 0 ? 'lg:col-span-2' : ''}`}
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#2563EB]/10 text-[#2563EB] dark:bg-[#60A5FA]/15 dark:text-[#60A5FA]">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-[var(--ink-primary)]">
                    {group.category}
                  </h3>
                </div>

                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="font-mono-tabular rounded-xl bg-[var(--bg-secondary)] px-3 py-1.5 text-xs font-medium text-[var(--ink-primary)] transition-colors hover:bg-[#2563EB] hover:text-white dark:hover:bg-[#60A5FA] dark:hover:text-[#0B0E17]"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
