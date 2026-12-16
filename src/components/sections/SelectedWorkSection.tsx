import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Lock } from 'lucide-react'
import { archiveProjects, flagshipProjects } from '../../data/projects'
import { embeddingState } from '../canvas/embeddingState'
import { ProjectVisualHeader } from '../projects/ProjectVisualHeader'

const CLUSTER_COORDS = [
  'vec[0.91, -0.14, 0.42]',
  'vec[-0.64, 0.78, 0.19]',
  'vec[0.42, 0.51, -0.83]',
  'vec[-0.88, -0.29, 0.54]',
  'vec[0.37, -0.71, -0.62]',
  'vec[0.12, 0.94, 0.31]',
]

export function SelectedWorkSection() {
  const pinStageRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<{ start: number; end: number; kill: () => void } | null>(null)
  const stUpdateRef = useRef<(() => void) | null>(null)
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const stage = pinStageRef.current
    if (!stage) return

    const canPin = window.matchMedia(
      '(min-width: 1024px) and (prefers-reduced-motion: no-preference)',
    )
    if (!canPin.matches) return

    let cancelled = false
    let cleanupPin: (() => void) | undefined

    void (async () => {
      const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
        import('gsap'),
        import('gsap/ScrollTrigger'),
      ])
      if (cancelled) return

      gsap.registerPlugin(ScrollTrigger)
      const mm = gsap.matchMedia()
      mm.add(
        '(min-width: 1024px) and (prefers-reduced-motion: no-preference)',
        () => {
          const trigger = ScrollTrigger.create({
            trigger: stage,
            start: 'top top+=72',
            end: '+=2400',
            pin: true,
            scrub: 0.4,
            onEnter: () => {
              embeddingState.targetClusterFocus = 1
            },
            onLeave: () => {
              embeddingState.targetClusterFocus = 0
            },
            onEnterBack: () => {
              embeddingState.targetClusterFocus = 1
            },
            onLeaveBack: () => {
              embeddingState.targetClusterFocus = 0
            },
            onUpdate: (self) => {
              const nextIdx = Math.min(
                flagshipProjects.length - 1,
                Math.floor(self.progress * flagshipProjects.length),
              )
              embeddingState.activeCluster = self.progress * (flagshipProjects.length - 1)
              setActiveIndex((prev) => (prev === nextIdx ? prev : nextIdx))
            },
          })

          triggerRef.current = trigger
          stUpdateRef.current = () => ScrollTrigger.update()

          return () => {
            triggerRef.current = null
            stUpdateRef.current = null
            embeddingState.targetClusterFocus = 0
            trigger.kill()
          }
        },
      )

      const rafId = requestAnimationFrame(() => {
        ScrollTrigger.refresh()
      })

      cleanupPin = () => {
        cancelAnimationFrame(rafId)
        mm.revert()
      }
    })()

    return () => {
      cancelled = true
      cleanupPin?.()
      embeddingState.targetClusterFocus = 0
    }
  }, [])

  const activeProject = flagshipProjects[activeIndex] ?? flagshipProjects[0]

  const selectCluster = (index: number) => {
    setActiveIndex(index)
    embeddingState.activeCluster = index
    embeddingState.targetClusterFocus = 1
    const trigger = triggerRef.current
    if (trigger) {
      const span = trigger.end - trigger.start
      const targetY =
        trigger.start + ((index + 0.5) / flagshipProjects.length) * span
      window.scrollTo({ top: targetY, behavior: 'auto' })
      stUpdateRef.current?.()
    }
  }

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="relative border-t border-[rgba(237,234,227,0.09)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-4 pb-10 lg:flex-row lg:items-end">
          <div>
            <span className="font-mono-tabular text-xs tracking-[0.12em] text-[#8A8A85] uppercase">
              Latent Cluster Index
            </span>
            <h2
              id="work-heading"
              className="font-display mt-2 text-3xl font-bold tracking-[-0.03em] text-[#EDEAE3] sm:text-5xl"
            >
              Selected{' '}
              <span className="font-serif-accent font-normal text-[#FF5B2E]">
                Work
              </span>
            </h2>
          </div>

          <p className="max-w-[44ch] text-sm leading-relaxed text-[#8A8A85]">
            Six systems mapped across semantic clusters. Scroll through on desktop or pick a cluster directly.
          </p>
        </div>

        {/* Desktop Pinned Asymmetric Cluster Stage */}
        <div ref={pinStageRef} className="hidden lg:block">
          <div className="grid grid-cols-12 items-start gap-8 rounded-2xl border border-[rgba(237,234,227,0.09)] bg-[#0B0B0C]/85 p-8">
            {/* Left Rail: Cluster Navigator & Active Vector Telemetry */}
            <div className="col-span-5 flex flex-col justify-between space-y-6">
              <div className="flex items-center justify-between border-b border-[rgba(237,234,227,0.09)] pb-4">
                <span className="font-mono-tabular text-xs text-[#FF5B2E]">
                  CLUSTER {activeProject.indexLabel} / 06
                </span>
                <span className="font-mono-tabular text-xs text-[#8A8A85]">
                  {CLUSTER_COORDS[activeIndex]}
                </span>
              </div>

              <ul className="space-y-2" aria-label="Project clusters">
                {flagshipProjects.map((project, idx) => {
                  const isActive = idx === activeIndex
                  return (
                    <li key={project.id}>
                      <button
                        type="button"
                        onClick={() => selectCluster(idx)}
                        className={`flex min-h-[50px] w-full items-center justify-between rounded-xl border px-4 text-left transition-colors duration-150 ${
                          isActive
                            ? 'border-[#FF5B2E]/50 bg-[#141416] text-[#EDEAE3]'
                            : 'border-transparent bg-transparent text-[#8A8A85] hover:border-[rgba(237,234,227,0.1)] hover:text-[#EDEAE3]'
                        }`}
                      >
                        <span className="flex items-center gap-3">
                          <span
                            className={`font-mono-tabular text-xs ${
                              isActive ? 'text-[#FF5B2E]' : 'text-[#8A8A85]'
                            }`}
                          >
                            {project.indexLabel}
                          </span>
                          <span className="font-display text-base font-semibold">
                            {project.title}
                          </span>
                        </span>
                        <span className="font-mono-tabular text-[11px] text-[#8A8A85]">
                          {project.category}
                        </span>
                      </button>
                    </li>
                  )
                })}
              </ul>
            </div>

            {/* Right Asymmetric Feature Card */}
            <article className="col-span-7 overflow-hidden rounded-2xl border border-[rgba(237,234,227,0.09)] bg-[#141416]">
              <ProjectVisualHeader projectId={activeProject.id} variant="hero" />

              <div className="p-7">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono-tabular text-xs text-[#FF5B2E]">
                    {activeProject.metricBadge}
                  </span>
                  <span className="font-mono-tabular text-xs text-[#8A8A85]">
                    {activeProject.period}
                  </span>
                </div>

                <h3 className="font-display mt-3 text-3xl font-bold tracking-tight text-[#EDEAE3]">
                  {activeProject.title}
                </h3>

                <p className="mt-2.5 max-w-[54ch] text-base leading-relaxed text-[#8A8A85]">
                  {activeProject.shortImpact}
                </p>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {activeProject.techStack.slice(0, 4).map((tech) => (
                    <li
                      key={tech}
                      className="font-mono-tabular rounded-md border border-[rgba(237,234,227,0.09)] bg-[#0B0B0C] px-2.5 py-1 text-xs text-[#EDEAE3]"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex items-center justify-between border-t border-[rgba(237,234,227,0.09)] pt-5">
                  <Link
                    to={`/work/${activeProject.slug}`}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#FF5B2E] px-5 text-sm font-semibold text-[#0B0B0C] transition-opacity hover:opacity-90"
                  >
                    <span>Open Case Study</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>

                  {activeProject.repoUrl ? (
                    <a
                      href={activeProject.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-1.5 text-xs font-medium text-[#EDEAE3] hover:text-[#FF5B2E]"
                    >
                      <span>Source Repository</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="font-mono-tabular inline-flex items-center gap-1.5 text-xs text-[#8A8A85]">
                      <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{activeProject.accessStatus}</span>
                    </span>
                  )}
                </div>
              </div>
            </article>
          </div>
        </div>

        {/* Mobile / Tablet Unpinned Editorial Stack */}
        <div className="space-y-6 lg:hidden">
          {flagshipProjects.map((project) => (
            <article
              key={project.id}
              className="overflow-hidden rounded-2xl border border-[rgba(237,234,227,0.09)] bg-[#141416]"
            >
              <ProjectVisualHeader projectId={project.id} variant="card" />

              <div className="p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-tabular text-xs text-[#FF5B2E]">
                    {project.indexLabel} · {project.category}
                  </span>
                  <span className="font-mono-tabular text-[11px] text-[#8A8A85]">
                    {project.period}
                  </span>
                </div>

                <h3 className="font-display mt-2.5 text-xl font-bold text-[#EDEAE3]">
                  {project.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-[#8A8A85]">
                  {project.shortImpact}
                </p>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[rgba(237,234,227,0.09)] pt-4">
                  <Link
                    to={`/work/${project.slug}`}
                    className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[#FF5B2E]"
                  >
                    <span>Case Study</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>

                  {project.repoUrl ? (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-1 text-xs text-[#EDEAE3]"
                    >
                      <span>GitHub</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="font-mono-tabular text-[11px] text-[#8A8A85]">
                      {project.accessStatus}
                    </span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Archive Index */}
        <div className="mt-12">
          <h3 className="font-mono-tabular text-xs tracking-[0.1em] text-[#8A8A85] uppercase">
            Archive Index
          </h3>
          <div className="mt-3 divide-y divide-[rgba(237,234,227,0.09)] rounded-xl border border-[rgba(237,234,227,0.09)] bg-[#141416]">
            {archiveProjects.map((item) => (
              <div
                key={item.id}
                className="grid grid-cols-1 items-center gap-2 px-5 py-4 md:grid-cols-12"
              >
                <div className="flex items-center gap-3 md:col-span-4">
                  <span className="font-mono-tabular text-xs text-[#8A8A85]">
                    {item.indexLabel}
                  </span>
                  <span className="font-display text-base font-semibold text-[#EDEAE3]">
                    {item.title}
                  </span>
                </div>
                <p className="text-sm text-[#8A8A85] md:col-span-5">{item.summary}</p>
                <div className="flex items-center justify-between gap-3 md:col-span-3 md:justify-end">
                  <span className="font-mono-tabular text-xs text-[#8A8A85]">
                    {item.techStack.slice(0, 3).join(' · ')}
                  </span>
                  <span className="font-mono-tabular text-[11px] text-[#8A8A85]">
                    {item.accessStatus}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
