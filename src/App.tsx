import { lazy, Suspense, useEffect, useState } from 'react'
import { motion, MotionConfig, useScroll } from 'framer-motion'
import { CommandPalette } from './components/layout/CommandPalette'
import { Footer } from './components/layout/Footer'
import { Navbar } from './components/layout/Navbar'
import { CaseStudyDrawer } from './components/projects/CaseStudyDrawer'
import { ContactSection } from './components/sections/ContactSection'
import { ExperienceSection } from './components/sections/ExperienceSection'
import { Hero } from './components/sections/Hero'
import { NumbersSection } from './components/sections/NumbersSection'
import { SelectedWorkSection } from './components/sections/SelectedWorkSection'
import { StackSection } from './components/sections/StackSection'
import { useLenisScroll } from './hooks/useLenisScroll'
import type { FlagshipProject } from './types/portfolio'

const EmbeddingCanvas = lazy(() => import('./components/canvas/EmbeddingCanvas'))

export default function App() {
  useLenisScroll()
  const [selectedProject, setSelectedProject] = useState<FlagshipProject | null>(null)
  const [commandOpen, setCommandOpen] = useState(false)
  const { scrollYProgress } = useScroll()

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setCommandOpen((prev) => !prev)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#0B0B0C] text-[#EDEAE3]">
        <Suspense fallback={null}>
          <EmbeddingCanvas />
        </Suspense>

        {/* Top GPU-only Scroll Progress Hairline */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX: scrollYProgress }}
          className="fixed top-0 right-0 left-0 z-50 h-[2px] origin-left bg-[#FF5B2E]"
        />

        <Navbar
          theme="dark"
          onToggleTheme={() => {}}
          onOpenCommandPalette={() => setCommandOpen(true)}
        />

        <main id="main-content" className="relative z-10">
          <Hero />
          <SelectedWorkSection />
          <NumbersSection />
          <ExperienceSection />
          <StackSection />
          <ContactSection />
        </main>

        <Footer />

        <CaseStudyDrawer
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />

        {commandOpen && (
          <CommandPalette
            isOpen={commandOpen}
            theme="dark"
            onToggleTheme={() => {}}
            onClose={() => setCommandOpen(false)}
            onSelectProject={setSelectedProject}
          />
        )}
      </div>
    </MotionConfig>
  )
}
