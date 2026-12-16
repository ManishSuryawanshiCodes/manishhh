import { lazy, Suspense, useEffect, useState } from 'react'

const EmbeddingCanvas = lazy(() => import('./EmbeddingCanvas'))

function StaticPosterFallback() {
  return (
    <div
      aria-hidden="true"
      className="embedding-poster-fallback pointer-events-none fixed inset-0 z-0"
    />
  )
}

function canMountPerformantWebGL(): boolean {
  if (typeof window === 'undefined') return false
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false

  const nav = navigator as Navigator & {
    deviceMemory?: number
    connection?: { saveData?: boolean }
  }
  if (nav.connection?.saveData) return false
  if (typeof nav.deviceMemory === 'number' && nav.deviceMemory <= 2) return false
  if (typeof nav.hardwareConcurrency === 'number' && nav.hardwareConcurrency <= 2) {
    return false
  }

  try {
    const canvas = document.createElement('canvas')
    const opts: WebGLContextAttributes = { failIfMajorPerformanceCaveat: true }
    const gl =
      canvas.getContext('webgl2', opts) || canvas.getContext('webgl', opts)
    return Boolean(gl)
  } catch {
    return false
  }
}

export function DeferredEmbeddingCanvas() {
  const [eligible, setEligible] = useState<boolean>(() => canMountPerformantWebGL())
  const [shouldLoad, setShouldLoad] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onMotionChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        setEligible(false)
        setShouldLoad(false)
      } else {
        setEligible(canMountPerformantWebGL())
      }
    }
    mq.addEventListener('change', onMotionChange)
    return () => mq.removeEventListener('change', onMotionChange)
  }, [])

  useEffect(() => {
    if (!eligible || shouldLoad) return

    const isMobileViewport = window.innerWidth < 1024
    if (isMobileViewport) {
      // On mobile, preserve zero main-thread TBT during initial load; hydrate WebGL on first interaction.
      const trigger = () => setShouldLoad(true)
      window.addEventListener('pointerdown', trigger, { once: true, passive: true })
      window.addEventListener('scroll', trigger, { once: true, passive: true })
      window.addEventListener('keydown', trigger, { once: true, passive: true })
      return () => {
        window.removeEventListener('pointerdown', trigger)
        window.removeEventListener('scroll', trigger)
        window.removeEventListener('keydown', trigger)
      }
    }

    // Desktop: load WebGL cleanly right after first paint idle window
    let cancelled = false
    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number
      cancelIdleCallback?: (id: number) => void
    }
    let idleId: number | undefined
    let timerId: number | undefined

    const rafId = window.requestAnimationFrame(() => {
      if (cancelled) return
      if (typeof win.requestIdleCallback === 'function') {
        idleId = win.requestIdleCallback(() => {
          if (!cancelled) setShouldLoad(true)
        }, { timeout: 250 })
      } else {
        timerId = window.setTimeout(() => {
          if (!cancelled) setShouldLoad(true)
        }, 160)
      }
    })

    return () => {
      cancelled = true
      window.cancelAnimationFrame(rafId)
      if (idleId !== undefined) win.cancelIdleCallback?.(idleId)
      if (timerId !== undefined) window.clearTimeout(timerId)
    }
  }, [eligible, shouldLoad])

  if (!eligible || !shouldLoad) {
    return <StaticPosterFallback />
  }

  return (
    <Suspense fallback={<StaticPosterFallback />}>
      <EmbeddingCanvas />
    </Suspense>
  )
}
