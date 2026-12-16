import { useState } from 'react'
import { motion } from 'framer-motion'
import { Award, Briefcase, GraduationCap } from 'lucide-react'
import { experienceData } from '../../data/experience'
import { achievementsData, educationData } from '../../data/personal'

type JourneyTab = 'experience' | 'education'

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const

export function ExperienceSection() {
  const [activeTab, setActiveTab] = useState<JourneyTab>('experience')

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <h2
              id="experience-heading"
              className="font-display text-3xl font-bold tracking-[-0.025em] text-[var(--ink-primary)] sm:text-4xl"
            >
              Experience &amp; Credentials
            </h2>
            <p className="mt-2 text-base text-[var(--ink-secondary)]">
              Studio delivery, high-volume event systems, and computer science academics.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Switch between Experience and Education"
            className="studio-card inline-flex rounded-2xl p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'experience'}
              onClick={() => setActiveTab('experience')}
              className={`inline-flex min-h-[40px] items-center gap-2 rounded-xl px-4 text-xs font-semibold transition-colors ${
                activeTab === 'experience'
                  ? 'bg-[#2563EB] text-white dark:bg-[#60A5FA] dark:text-[#0B0E17]'
                  : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
              }`}
            >
              <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Experience</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'education'}
              onClick={() => setActiveTab('education')}
              className={`inline-flex min-h-[40px] items-center gap-2 rounded-xl px-4 text-xs font-semibold transition-colors ${
                activeTab === 'education'
                  ? 'bg-[#2563EB] text-white dark:bg-[#60A5FA] dark:text-[#0B0E17]'
                  : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
              }`}
            >
              <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Education &amp; Honors</span>
            </button>
          </div>
        </div>

        {activeTab === 'experience' ? (
          <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-3">
            {experienceData.map((role, index) => (
              <motion.article
                key={role.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.05,
                  ease: EASE_OUT_EXPO,
                }}
                className="studio-card studio-card-hover flex flex-col justify-between rounded-2xl p-6"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <span className="font-mono-tabular rounded-md bg-[#F59E0B]/15 px-2.5 py-1 text-[11px] font-semibold text-[#D97706] dark:text-[#F59E0B]">
                      {role.impactMetric}
                    </span>
                    <span className="font-mono-tabular text-[11px] font-medium text-[var(--ink-secondary)]">
                      {role.period}
                    </span>
                  </div>

                  <h3 className="font-display mt-4 text-xl font-bold text-[var(--ink-primary)]">
                    {role.organization}
                  </h3>
                  <p className="mt-0.5 text-sm font-semibold text-[#2563EB] dark:text-[#60A5FA]">
                    {role.role}
                  </p>

                  <ul className="mt-4 space-y-2.5">
                    {role.highlights.slice(0, 2).map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2 text-sm leading-relaxed text-[var(--ink-secondary)]"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB] dark:bg-[#60A5FA]"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <ul className="mt-5 flex flex-wrap gap-1.5 border-t border-[var(--border-subtle)] pt-4">
                  {role.stack.slice(0, 4).map((tech) => (
                    <li
                      key={tech}
                      className="font-mono-tabular rounded-lg bg-[var(--bg-secondary)] px-2.5 py-1 text-[11px] font-medium text-[var(--ink-secondary)]"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-6">
              {educationData.map((edu) => (
                <div key={edu.id} className="studio-card rounded-2xl p-6">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-lg font-bold text-[var(--ink-primary)]">
                      {edu.degree}
                    </h3>
                    <span className="font-mono-tabular shrink-0 rounded-md bg-[#2563EB]/10 px-2.5 py-1 text-xs font-semibold text-[#2563EB] dark:bg-[#60A5FA]/15 dark:text-[#60A5FA]">
                      {edu.period}
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-medium text-[var(--ink-secondary)]">
                    {edu.institution} · {edu.location}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {edu.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="studio-card divide-y divide-[var(--border-subtle)] overflow-hidden rounded-2xl lg:col-span-6">
              {achievementsData.map((item) => (
                <div key={item.id} className="flex items-start gap-3.5 p-5">
                  <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F59E0B]/15 text-[#D97706] dark:text-[#F59E0B]">
                    <Award className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="font-mono-tabular text-[11px] font-semibold text-[#2563EB] dark:text-[#60A5FA]">
                      {item.context}
                    </span>
                    <h3 className="font-display mt-0.5 text-base font-bold text-[var(--ink-primary)]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
