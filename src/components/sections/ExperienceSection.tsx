import { useState } from 'react'
import { experienceData } from '../../data/experience'
import { achievementsData, educationData } from '../../data/personal'
import { Reveal } from '../motion/MotionPrimitives'

type JourneyTab = 'experience' | 'education'

export function ExperienceSection() {
  const [activeTab, setActiveTab] = useState<JourneyTab>('experience')

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative border-t border-[rgba(237,234,227,0.09)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-5 pb-10 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono-tabular text-xs tracking-[0.12em] text-[#8A8A85] uppercase">
              Track Record
            </span>
            <h2
              id="experience-heading"
              className="font-display mt-2 text-3xl font-bold tracking-[-0.03em] text-[#EDEAE3] sm:text-5xl"
            >
              Experience &amp;{' '}
              <span className="font-serif-accent font-normal text-[#FF5B2E]">
                Credentials
              </span>
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Experience and Education tabs"
            className="inline-flex rounded-xl border border-[rgba(237,234,227,0.09)] bg-[#141416] p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'experience'}
              onClick={() => setActiveTab('experience')}
              className={`min-h-[40px] rounded-lg px-4 text-xs font-semibold transition-colors ${
                activeTab === 'experience'
                  ? 'bg-[#FF5B2E] text-[#0B0B0C]'
                  : 'text-[#8A8A85] hover:text-[#EDEAE3]'
              }`}
            >
              Experience
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'education'}
              onClick={() => setActiveTab('education')}
              className={`min-h-[40px] rounded-lg px-4 text-xs font-semibold transition-colors ${
                activeTab === 'education'
                  ? 'bg-[#FF5B2E] text-[#0B0B0C]'
                  : 'text-[#8A8A85] hover:text-[#EDEAE3]'
              }`}
            >
              Education &amp; Honors
            </button>
          </div>
        </div>

        {activeTab === 'experience' ? (
          <div className="divide-y divide-[rgba(237,234,227,0.09)] overflow-hidden rounded-2xl border border-[rgba(237,234,227,0.09)] bg-[#141416]">
            {experienceData.map((role, index) => (
              <Reveal key={role.id} delay={index * 0.05}>
                <article className="grid grid-cols-1 gap-6 p-6 sm:p-8 lg:grid-cols-12">
                  <div className="lg:col-span-4">
                    <span className="font-mono-tabular text-xs text-[#FF5B2E]">
                      {role.period}
                    </span>
                    <h3 className="font-display mt-2 text-2xl font-bold text-[#EDEAE3]">
                      {role.organization}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[#8A8A85]">
                      {role.role} · {role.location}
                    </p>
                    <span className="font-mono-tabular mt-4 inline-block rounded border border-[#FF5B2E]/35 bg-[#FF5B2E]/10 px-2.5 py-1 text-[11px] font-medium text-[#FF5B2E]">
                      {role.impactMetric}
                    </span>
                  </div>

                  <div className="lg:col-span-8">
                    <ul className="space-y-3">
                      {role.highlights.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-3 text-sm leading-relaxed text-[#EDEAE3]/90 sm:text-base"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF5B2E]"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    <ul className="mt-5 flex flex-wrap gap-2">
                      {role.stack.map((tech) => (
                        <li
                          key={tech}
                          className="font-mono-tabular rounded-md border border-[rgba(237,234,227,0.09)] bg-[#0B0B0C] px-2.5 py-1 text-xs text-[#8A8A85]"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-6">
              {educationData.map((edu) => (
                <div
                  key={edu.id}
                  className="rounded-2xl border border-[rgba(237,234,227,0.09)] bg-[#141416] p-6"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-lg font-bold text-[#EDEAE3]">
                      {edu.degree}
                    </h3>
                    <span className="font-mono-tabular shrink-0 text-xs text-[#FF5B2E]">
                      {edu.period}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-[#8A8A85]">
                    {edu.institution} · {edu.location}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#EDEAE3]/85">
                    {edu.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="divide-y divide-[rgba(237,234,227,0.09)] overflow-hidden rounded-2xl border border-[rgba(237,234,227,0.09)] bg-[#141416] lg:col-span-6">
              {achievementsData.map((item) => (
                <div key={item.id} className="p-6">
                  <span className="font-mono-tabular text-[11px] text-[#FF5B2E] uppercase">
                    {item.context}
                  </span>
                  <h3 className="font-display mt-1 text-base font-bold text-[#EDEAE3]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#8A8A85]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
