import { Component, type ErrorInfo, type ReactNode, useEffect, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { PerformanceMonitor } from '@react-three/drei'
import { EmbeddingField } from './EmbeddingField'
import { embeddingState } from './embeddingState'

interface ErrorBoundaryState {
  hasError: boolean
}

class WebGLErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true }
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    // Graceful downgrade to static poster fallback
  }

  render() {
    if (this.state.hasError) return this.props.fallback
    return this.props.children
  }
}

function StaticPosterFallback() {
  return (
    <div
      aria-hidden="true"
      className="embedding-poster-fallback pointer-events-none fixed inset-0 z-0"
    />
  )
}

function detectWebGLSupport(): boolean {
  if (typeof window === 'undefined') return false
  try {
    const canvas = document.createElement('canvas')
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl')),
    )
  } catch {
    return false
  }
}

function detectLowPowerDevice(): boolean {
  if (typeof window === 'undefined') return false
  const isSmallViewport = window.innerWidth < 1024
  const lowCores =
    typeof navigator.hardwareConcurrency === 'number' && navigator.hardwareConcurrency <= 4
  return isSmallViewport || lowCores
}

export default function EmbeddingCanvas() {
  const [mountedAfterPaint, setMountedAfterPaint] = useState(false)
  const [isCompact, setIsCompact] = useState<boolean>(() => detectLowPowerDevice())
  const [dpr, setDpr] = useState<number>(() => (detectLowPowerDevice() ? 1 : 1.5))
  const [reducedMotion, setReducedMotion] = useState<boolean>(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false,
  )
  const [webglReady, setWebglReady] = useState<boolean>(() => detectWebGLSupport())

  // Lazy-mount WebGL after first paint so LCP typography paints immediately
  useEffect(() => {
    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number
      cancelIdleCallback?: (id: number) => void
    }

    if (typeof win.requestIdleCallback === 'function') {
      const id = win.requestIdleCallback(() => setMountedAfterPaint(true), { timeout: 180 })
      return () => win.cancelIdleCallback?.(id)
    }

    const timer = window.setTimeout(() => setMountedAfterPaint(true), 60)
    return () => window.clearTimeout(timer)
  }, [])

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onMotionChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches)
    mq.addEventListener('change', onMotionChange)

    const onResize = () => {
      const compact = detectLowPowerDevice()
      setIsCompact(compact)
      setDpr(compact ? 1 : 1.5)
    }

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return
      embeddingState.targetPointerX = (e.clientX / window.innerWidth) * 2 - 1
      embeddingState.targetPointerY = -((e.clientY / window.innerHeight) * 2 - 1)
    }

    window.addEventListener('resize', onResize, { passive: true })
    window.addEventListener('pointermove', onPointerMove, { passive: true })

    return () => {
      mq.removeEventListener('change', onMotionChange)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('pointermove', onPointerMove)
    }
  }, [])

  if (!webglReady || !mountedAfterPaint) {
    return <StaticPosterFallback />
  }

  return (
    <WebGLErrorBoundary fallback={<StaticPosterFallback />}>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
      >
        <Canvas
          dpr={[1, Math.min(dpr, 1.5)]}
          frameloop={reducedMotion ? 'demand' : 'always'}
          camera={{ position: [0, 0, 5.4], fov: 46, near: 0.1, far: 40 }}
          gl={{
            antialias: false,
            powerPreference: 'high-performance',
            alpha: true,
          }}
          onCreated={({ gl }) => {
            const onLost = (e: Event) => {
              e.preventDefault()
              setWebglReady(false)
            }
            gl.domElement.addEventListener('webglcontextlost', onLost, false)
          }}
        >
          <PerformanceMonitor
            onDecline={() => {
              setDpr(1)
              setIsCompact(true)
            }}
          />
          <EmbeddingField isCompact={isCompact} reducedMotion={reducedMotion} />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  )
}
