import { lazy, Suspense, useEffect, useState } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, MotionConfig, useScroll } from 'framer-motion'
import { CommandPalette } from './components/layout/CommandPalette'
import { Footer } from './components/layout/Footer'
import { Navbar } from './components/layout/Navbar'
import { useLenisScroll } from './hooks/useLenisScroll'
import { CaseStudyPage } from './pages/CaseStudyPage'
import { HomePage } from './pages/HomePage'

const EmbeddingCanvas = lazy(() => import('./components/canvas/EmbeddingCanvas'))

export default function App() {
  useLenisScroll()
  const [commandOpen, setCommandOpen] = useState(false)
  const { scrollYProgress } = useScroll()
  const location = useLocation()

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

        <Navbar onOpenCommandPalette={() => setCommandOpen(true)} />

        <main id="main-content" className="relative z-10">
          <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
              <Route path="/" element={<HomePage />} />
              <Route path="/work/:slug" element={<CaseStudyPage />} />
              <Route path="*" element={<HomePage />} />
            </Routes>
          </AnimatePresence>
        </main>

        <Footer />

        {commandOpen && (
          <CommandPalette
            isOpen={commandOpen}
            onClose={() => setCommandOpen(false)}
          />
        )}
      </div>
    </MotionConfig>
  )
}
