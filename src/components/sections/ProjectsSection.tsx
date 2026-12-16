import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { archiveProjects, flagshipProjects } from '../../data/projects'
import type { FlagshipProject, ProjectCategory } from '../../types/portfolio'
import { ProjectVisualHeader } from '../projects/ProjectVisualHeader'

interface ProjectsSectionProps {
  onSelectProject: (project: FlagshipProject) => void
}

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const

const CATEGORIES: ProjectCategory[] = [
  'All',
  'GenAI & RAG',
  'Production SaaS',
  'Mobile & AI',
  'Full-Stack',
  'Security',
  'Web Design',
]

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All')

  const filteredFlagship = useMemo(() => {
    if (activeCategory === 'All') return flagshipProjects
    return flagshipProjects.filter((p) => p.category === activeCategory)
  }, [activeCategory])

  const filteredArchive = useMemo(() => {
    if (activeCategory === 'All') return archiveProjects
    return archiveProjects.filter((p) => p.category === activeCategory)
  }, [activeCategory])

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="relative py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            <h2
              id="work-heading"
              className="font-display text-3xl font-bold tracking-[-0.025em] text-[var(--ink-primary)] sm:text-4xl"
            >
              Selected Work
            </h2>
            <p className="mt-2 text-base text-[var(--ink-secondary)]">
              Click any system to inspect architecture, stack, and metrics.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter projects by domain"
            className="flex flex-wrap gap-1.5"
          >
            {CATEGORIES.map((category) => {
              const isSelected = activeCategory === category
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  aria-pressed={isSelected}
                  className={`min-h-[38px] rounded-xl px-3.5 text-xs font-medium transition-colors ${
                    isSelected
                      ? 'bg-[#2563EB] text-white shadow-xs dark:bg-[#60A5FA] dark:text-[#0B0E17]'
                      : 'studio-card text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  {category}
                </button>
              )
            })}
          </div>
        </div>

        {filteredFlagship.length > 0 && (
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredFlagship.map((project, index) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{
                  duration: 0.42,
                  delay: Math.min(index * 0.04, 0.16),
                  ease: EASE_OUT_EXPO,
                }}
                className="studio-card studio-card-hover flex flex-col justify-between overflow-hidden rounded-2xl"
              >
                <div>
                  <ProjectVisualHeader projectId={project.id} />

                  <div className="p-5 sm:p-6">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-tabular rounded-md bg-[#2563EB]/10 px-2.5 py-1 text-[11px] font-semibold text-[#2563EB] dark:bg-[#60A5FA]/15 dark:text-[#60A5FA]">
                        {project.category}
                      </span>
                      <span className="font-mono-tabular text-[11px] font-medium text-[var(--ink-secondary)]">
                        {project.period}
                      </span>
                    </div>

                    <h3 className="font-display mt-3.5 text-xl font-bold tracking-tight text-[var(--ink-primary)]">
                      {project.title}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {project.shortImpact}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 sm:px-6 sm:pb-6">
                  <ul className="flex flex-wrap gap-1.5">
                    {project.techStack.slice(0, 3).map((tech) => (
                      <li
                        key={tech}
                        className="font-mono-tabular rounded-lg bg-[var(--bg-secondary)] px-2.5 py-1 text-[11px] font-medium text-[var(--ink-secondary)]"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex items-center justify-between border-t border-[var(--border-subtle)] pt-4">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#2563EB] transition-colors hover:text-[#1D4ED8] dark:text-[#60A5FA] dark:hover:text-[#93C5FD]"
                    >
                      <span>Inspect</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>

                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${project.title} GitHub repository`}
                        className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg text-[var(--ink-secondary)] transition-colors hover:bg-[var(--bg-secondary)] hover:text-[var(--ink-primary)]"
                      >
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}

        {filteredArchive.length > 0 && (
          <div className="mt-10">
            <h3 className="font-mono-tabular text-xs font-semibold tracking-wide text-[var(--ink-secondary)] uppercase">
              More Builds
            </h3>

            <div className="studio-card mt-3 divide-y divide-[var(--border-subtle)] overflow-hidden rounded-2xl">
              {filteredArchive.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col justify-between gap-3 px-5 py-4 transition-colors hover:bg-[var(--bg-secondary)]/45 sm:flex-row sm:items-center"
                >
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-display text-base font-bold text-[var(--ink-primary)]">
                      {item.title}
                    </span>
                    <span className="font-mono-tabular rounded-md bg-[var(--bg-secondary)] px-2 py-0.5 text-[11px] font-medium text-[var(--ink-secondary)]">
                      {item.category}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-4 sm:justify-end">
                    <span className="font-mono-tabular text-xs text-[var(--ink-secondary)]">
                      {item.techStack.slice(0, 3).join(' · ')}
                    </span>
                    {item.repoUrl && (
                      <a
                        href={item.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${item.title} repository on GitHub`}
                        className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-xl border border-[var(--border-subtle)] text-[var(--ink-primary)] transition-colors hover:border-[var(--border-strong)]"
                      >
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    )}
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
