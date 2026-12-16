import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, Lock } from 'lucide-react'
import { ProjectVisualHeader } from '../components/projects/ProjectVisualHeader'
import { flagshipProjects } from '../data/projects'

export function CaseStudyPage() {
  const { slug } = useParams<{ slug: string }>()
  const index = flagshipProjects.findIndex((p) => p.slug === slug)
  const project = index >= 0 ? flagshipProjects[index] : undefined

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [slug])

  if (!project) {
    return (
      <section className="mx-auto max-w-[1280px] px-5 pt-36 pb-24 sm:px-8 lg:px-12">
        <span className="font-mono-tabular text-xs text-[#FF5B2E]">404 / UNKNOWN SLUG</span>
        <h1 className="font-display mt-3 text-4xl font-bold text-[#EDEAE3]">
          Case study not found
        </h1>
        <p className="mt-3 text-base text-[#8A8A85]">
          No project matches &ldquo;{slug}&rdquo;.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#FF5B2E] px-5 text-sm font-semibold text-[#0B0B0C]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Portfolio</span>
        </Link>
      </section>
    )
  }

  const nextProject = flagshipProjects[(index + 1) % flagshipProjects.length]

  return (
    <motion.article
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
      className="mx-auto max-w-[1120px] px-5 pt-28 pb-24 sm:px-8 sm:pt-32 lg:px-12"
    >
      <Link
        to="/#work"
        className="inline-flex min-h-[44px] items-center gap-2 text-xs font-medium text-[#8A8A85] transition-colors hover:text-[#EDEAE3]"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Back to Selected Work</span>
      </Link>

      <header className="mt-6 border-b border-[rgba(237,234,227,0.09)] pb-8">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-mono-tabular text-xs text-[#FF5B2E]">
            {project.indexLabel} · {project.category}
          </span>
          <span className="font-mono-tabular text-xs text-[#8A8A85]">
            {project.period}
          </span>
        </div>

        <h1 className="font-display mt-3 text-4xl font-bold tracking-[-0.03em] text-[#EDEAE3] sm:text-5xl lg:text-6xl">
          {project.title}
        </h1>
        <p className="font-serif-accent mt-2 text-2xl text-[#8A8A85] sm:text-3xl">
          {project.subtitle}
        </p>

        <p className="mt-5 max-w-[62ch] text-base leading-relaxed text-[#EDEAE3]/90 sm:text-lg">
          {project.shortImpact}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          {project.repoUrl ? (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#FF5B2E] px-5 text-sm font-semibold text-[#0B0B0C] transition-opacity hover:opacity-90"
            >
              <span>View Source on GitHub</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          ) : (
            <span className="font-mono-tabular inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[rgba(237,234,227,0.12)] bg-[#141416] px-4 text-xs text-[#8A8A85]">
              <Lock className="h-3.5 w-3.5 text-[#FF5B2E]" aria-hidden="true" />
              <span>{project.accessStatus}</span>
            </span>
          )}

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[rgba(237,234,227,0.12)] bg-[#141416] px-5 text-sm font-medium text-[#EDEAE3] hover:border-[#FF5B2E]"
            >
              <span>Open Live Site</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
        </div>
      </header>

      {/* Promoted Mini UI Mock-Up Hero */}
      <div className="mt-8">
        <ProjectVisualHeader projectId={project.id} variant="hero" />
      </div>

      {/* Verified Metrics */}
      <dl className="mt-8 grid grid-cols-1 divide-y divide-[rgba(237,234,227,0.09)] overflow-hidden rounded-2xl border border-[rgba(237,234,227,0.09)] bg-[#141416] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        {project.metrics.map((metric) => (
          <div key={metric.label} className="p-6">
            <dt className="font-mono-tabular text-xs text-[#8A8A85] uppercase">
              {metric.label}
            </dt>
            <dd className="font-display mt-2 text-2xl font-bold text-[#EDEAE3] sm:text-3xl">
              {metric.value}
            </dd>
            {metric.note && (
              <p className="font-mono-tabular mt-1 text-xs text-[#8A8A85]">
                {metric.note}
              </p>
            )}
          </div>
        ))}
      </dl>

      {/* Problem */}
      <section className="mt-12 grid grid-cols-1 gap-6 border-t border-[rgba(237,234,227,0.09)] pt-8 lg:grid-cols-12">
        <h2 className="font-mono-tabular text-xs font-medium tracking-[0.1em] text-[#FF5B2E] uppercase lg:col-span-4">
          01 / Problem
        </h2>
        <p className="text-base leading-relaxed text-[#EDEAE3]/90 lg:col-span-8 sm:text-lg">
          {project.problem}
        </p>
      </section>

      {/* Architecture */}
      <section className="mt-12 grid grid-cols-1 gap-6 border-t border-[rgba(237,234,227,0.09)] pt-8 lg:grid-cols-12">
        <h2 className="font-mono-tabular text-xs font-medium tracking-[0.1em] text-[#FF5B2E] uppercase lg:col-span-4">
          02 / Architecture
        </h2>
        <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-8">
          {project.architecture.map((node) => (
            <li
              key={node.stage}
              className="rounded-xl border border-[rgba(237,234,227,0.09)] bg-[#141416] p-5"
            >
              <div className="font-mono-tabular text-xs font-medium text-[#FF5B2E]">
                {node.stage}
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#EDEAE3]/85">
                {node.detail}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* Engineering Decisions */}
      <section className="mt-12 grid grid-cols-1 gap-6 border-t border-[rgba(237,234,227,0.09)] pt-8 lg:grid-cols-12">
        <h2 className="font-mono-tabular text-xs font-medium tracking-[0.1em] text-[#FF5B2E] uppercase lg:col-span-4">
          03 / Key Decisions
        </h2>
        <div className="space-y-4 lg:col-span-8">
          {project.decisions.map((decision) => (
            <div
              key={decision.choice}
              className="rounded-xl border border-[rgba(237,234,227,0.09)] bg-[#141416] p-5"
            >
              <h3 className="font-display text-base font-semibold text-[#EDEAE3]">
                {decision.choice}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#8A8A85]">
                {decision.tradeoff}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Highlights & Stack */}
      <section className="mt-12 grid grid-cols-1 gap-6 border-t border-[rgba(237,234,227,0.09)] pt-8 lg:grid-cols-12">
        <h2 className="font-mono-tabular text-xs font-medium tracking-[0.1em] text-[#FF5B2E] uppercase lg:col-span-4">
          04 / Outcomes &amp; Stack
        </h2>
        <div className="space-y-6 lg:col-span-8">
          <ul className="space-y-3">
            {project.highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 text-sm leading-relaxed text-[#EDEAE3]/90 sm:text-base"
              >
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5B2E]"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <ul className="flex flex-wrap gap-2 pt-2">
            {project.techStack.map((tech) => (
              <li
                key={tech}
                className="font-mono-tabular rounded-md border border-[rgba(237,234,227,0.1)] bg-[#141416] px-3 py-1.5 text-xs text-[#EDEAE3]"
              >
                {tech}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Next Case Study */}
      <footer className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-[rgba(237,234,227,0.09)] pt-8 sm:flex-row sm:items-center">
        <div>
          <span className="font-mono-tabular text-xs text-[#8A8A85] uppercase">
            Next Case Study
          </span>
          <div className="font-display mt-1 text-2xl font-bold text-[#EDEAE3]">
            {nextProject.title}
          </div>
        </div>

        <Link
          to={`/work/${nextProject.slug}`}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[rgba(237,234,227,0.14)] bg-[#141416] px-5 text-sm font-medium text-[#EDEAE3] transition-colors hover:border-[#FF5B2E] hover:text-[#FF5B2E]"
        >
          <span>Inspect {nextProject.indexLabel}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </footer>
    </motion.article>
  )
}
