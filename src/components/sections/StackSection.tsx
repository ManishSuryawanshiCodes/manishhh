import { skillGroupsData } from '../../data/skills'
import { Reveal } from '../motion/MotionPrimitives'

export function StackSection() {
  return (
    <section
      id="skills"
      aria-labelledby="stack-heading"
      className="relative border-t border-[rgba(237,234,227,0.09)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="pb-10">
            <span className="font-mono-tabular text-xs tracking-[0.12em] text-[#8A8A85] uppercase">
              Engineering Matrix
            </span>
            <h2
              id="stack-heading"
              className="font-display mt-2 text-3xl font-bold tracking-[-0.03em] text-[#EDEAE3] sm:text-5xl"
            >
              Core{' '}
              <span className="font-serif-accent font-normal text-[#FF5B2E]">
                Stack
              </span>
            </h2>
          </div>
        </Reveal>

        <div className="divide-y divide-[rgba(237,234,227,0.09)] overflow-hidden rounded-2xl border border-[rgba(237,234,227,0.09)] bg-[#141416]">
          {skillGroupsData.map((group, index) => (
            <Reveal key={group.id} delay={index * 0.04}>
              <div className="grid grid-cols-1 items-center gap-4 p-6 lg:grid-cols-12">
                <h3 className="font-display text-lg font-semibold text-[#EDEAE3] lg:col-span-4">
                  {group.category}
                </h3>

                <ul className="flex flex-wrap gap-2 lg:col-span-8">
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="font-mono-tabular rounded-md border border-[rgba(237,234,227,0.09)] bg-[#0B0B0C] px-3 py-1.5 text-xs text-[#EDEAE3] transition-colors hover:border-[#FF5B2E]/50 hover:text-[#FF5B2E]"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
