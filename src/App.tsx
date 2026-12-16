import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { DeferredEmbeddingCanvas } from './components/canvas/DeferredEmbeddingCanvas'
import { Footer } from './components/layout/Footer'
import { Navbar } from './components/layout/Navbar'
import { useLenisScroll } from './hooks/useLenisScroll'
import { HomePage } from './pages/HomePage'

const CaseStudyPage = lazy(() =>
  import('./pages/CaseStudyPage').then((m) => ({ default: m.CaseStudyPage })),
)
const CommandPalette = lazy(() =>
  import('./components/layout/CommandPalette').then((m) => ({
    default: m.CommandPalette,
  })),
)

export default function App() {
  useLenisScroll()
  const [commandOpen, setCommandOpen] = useState(false)
  const progressBarRef = useRef<HTMLDivElement>(null)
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

  useEffect(() => {
    let rafPending = false
    const updateProgress = () => {
      rafPending = false
      const bar = progressBarRef.current
      if (!bar) return
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1,
      )
      const ratio = Math.min(Math.max(window.scrollY / maxScroll, 0), 1)
      bar.style.transform = `scaleX(${ratio})`
    }

    const onScroll = () => {
      if (rafPending) return
      rafPending = true
      requestAnimationFrame(updateProgress)
    }

    updateProgress()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [location.pathname])

  return (
    <div className="relative min-h-screen bg-[#0B0B0C] text-[#EDEAE3]">
      <DeferredEmbeddingCanvas />

      {/* Top GPU-only Scroll Progress Hairline */}
      <div
        ref={progressBarRef}
        aria-hidden="true"
        style={{ transform: 'scaleX(0)' }}
        className="fixed top-0 right-0 left-0 z-50 h-[2px] origin-left bg-[#FF5B2E]"
      />

      <Navbar onOpenCommandPalette={() => setCommandOpen(true)} />

      <main id="main-content" className="relative z-10">
        <Suspense fallback={null}>
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<HomePage />} />
            <Route path="/work/:slug" element={<CaseStudyPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </Suspense>
      </main>

      <Footer />

      {commandOpen && (
        <Suspense fallback={null}>
          <CommandPalette
            isOpen={commandOpen}
            onClose={() => setCommandOpen(false)}
          />
        </Suspense>
      )}
    </div>
  )
}
