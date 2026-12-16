import { Component, type ErrorInfo, type ReactNode, useEffect, useRef, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { ContactShadows, Environment, Lightformer, PerformanceMonitor } from '@react-three/drei'
import { AnimatePresence, motion } from 'framer-motion'
import { Bot, Hand, Move, Music, RefreshCw, ScanSearch, Sparkles } from 'lucide-react'
import * as THREE from 'three'
import type { ThemeMode } from '../../hooks/useTheme'
import { StudioBot, type BotGesture, type BotMotionRef } from './StudioBot'

interface HeroRobotStageProps {
  theme: ThemeMode
}

interface ErrorBoundaryState {
  hasError: boolean
}

class RobotCanvasErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true }
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    // Graceful downgrade to static companion card
  }

  render() {
    if (this.state.hasError) return this.props.fallback
    return this.props.children
  }
}

function StaticCompanionFallback() {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center p-8 text-center">
      <div className="flex h-24 w-24 items-center justify-center rounded-3xl bg-[#2563EB]/12 text-[#2563EB] dark:text-[#60A5FA]">
        <Bot className="h-12 w-12" aria-hidden="true" />
      </div>
      <p className="mt-4 text-sm font-medium text-[var(--ink-secondary)]">
        Interactive 3D Studio Companion
      </p>
    </div>
  )
}

function canUseWebGL(): boolean {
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

const GESTURES: { id: BotGesture; label: string; icon: typeof Hand }[] = [
  { id: 'wave', label: 'Wave', icon: Hand },
  { id: 'jump', label: 'Jump & Spin', icon: RefreshCw },
  { id: 'dance', label: 'Dance', icon: Music },
  { id: 'scan', label: 'AI Scan', icon: ScanSearch },
  { id: 'cheer', label: 'Cheer', icon: Sparkles },
]

const SPEECH_LINES = [
  "Hi! I'm Manish's AI buddy",
  'Drag me anywhere',
  'Sub-800ms RAG inside',
  'Offline-first POS built',
  '1,000+ live check-ins',
]

export function HeroRobotStage({ theme }: HeroRobotStageProps) {
  const [gesture, setGesture] = useState<BotGesture>('idle')
  const [gestureTrigger, setGestureTrigger] = useState(0)
  const [speechText, setSpeechText] = useState<string | null>(null)
  const [dpr, setDpr] = useState<number>(() =>
    typeof window !== 'undefined' && window.innerWidth < 768 ? 1.25 : 1.5,
  )
  const [reducedMotion, setReducedMotion] = useState<boolean>(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false,
  )
  const [webglReady] = useState<boolean>(() => canUseWebGL())

  const stageRef = useRef<HTMLDivElement>(null)
  const speechTimerRef = useRef<number | null>(null)
  const speechIndexRef = useRef<number>(0)
  const dragStartRef = useRef<{
    clientX: number
    clientY: number
    startDragX: number
    startDragY: number
    startRotY: number
    startRotX: number
  } | null>(null)

  const motionRef = useRef<BotMotionRef>({
    pointerX: 0,
    pointerY: 0,
    targetDragX: 0,
    targetDragY: 0,
    dragX: 0,
    dragY: 0,
    targetRotY: 0.18,
    targetRotX: 0.04,
    rotY: 0.18,
    rotX: 0.04,
    isDragging: false,
  })

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onMotion = (e: MediaQueryListEvent) => setReducedMotion(e.matches)
    mq.addEventListener('change', onMotion)

    const onWindowPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'touch') {
        motionRef.current.pointerX = (e.clientX / window.innerWidth) * 2 - 1
        motionRef.current.pointerY = -((e.clientY / window.innerHeight) * 2 - 1)
      }
    }
    window.addEventListener('pointermove', onWindowPointerMove, { passive: true })

    return () => {
      mq.removeEventListener('change', onMotion)
      window.removeEventListener('pointermove', onWindowPointerMove)
      if (speechTimerRef.current) window.clearTimeout(speechTimerRef.current)
    }
  }, [])

  const showSpeechBubble = (line?: string) => {
    if (speechTimerRef.current) window.clearTimeout(speechTimerRef.current)
    const nextLine = line ?? SPEECH_LINES[speechIndexRef.current % SPEECH_LINES.length]
    speechIndexRef.current += 1
    setSpeechText(nextLine)
    speechTimerRef.current = window.setTimeout(() => {
      setSpeechText(null)
    }, 2800)
  }

  const triggerGesture = (next: BotGesture, line?: string) => {
    setGesture(next)
    setGestureTrigger((n) => n + 1)
    if (line) showSpeechBubble(line)
  }

  const handleBotClick = () => {
    const choices: BotGesture[] = ['wave', 'jump', 'dance', 'scan', 'cheer']
    const pick = choices[speechIndexRef.current % choices.length]
    triggerGesture(pick, SPEECH_LINES[speechIndexRef.current % SPEECH_LINES.length])
  }

  const handleStagePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    motionRef.current.isDragging = true
    dragStartRef.current = {
      clientX: e.clientX,
      clientY: e.clientY,
      startDragX: motionRef.current.targetDragX,
      startDragY: motionRef.current.targetDragY,
      startRotY: motionRef.current.targetRotY,
      startRotX: motionRef.current.targetRotX,
    }
    if (e.pointerType !== 'touch') {
      e.currentTarget.setPointerCapture(e.pointerId)
    }
  }

  const handleStagePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const start = dragStartRef.current
    if (!start || !motionRef.current.isDragging) return

    const dx = e.clientX - start.clientX
    const dy = e.clientY - start.clientY

    // Simultaneous smooth 360 orbit rotation + spatial stage nudge
    motionRef.current.targetRotY = start.startRotY + dx * 0.012
    motionRef.current.targetRotX = THREE.MathUtils.clamp(start.startRotX + dy * 0.007, -0.55, 0.55)
    motionRef.current.targetDragX = THREE.MathUtils.clamp(start.startDragX + dx * 0.0035, -0.85, 0.85)
    motionRef.current.targetDragY = THREE.MathUtils.clamp(start.startDragY - dy * 0.003, -0.42, 0.52)
  }

  const handleStagePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    motionRef.current.isDragging = false
    dragStartRef.current = null
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId)
    }
  }

  return (
    <div className="flex flex-col items-center">
      <div
        ref={stageRef}
        onPointerDown={handleStagePointerDown}
        onPointerMove={handleStagePointerMove}
        onPointerUp={handleStagePointerUp}
        onPointerCancel={handleStagePointerUp}
        className="studio-card relative h-[360px] w-full overflow-hidden rounded-3xl select-none sm:h-[430px] lg:h-[470px]"
        style={{
          touchAction: 'pan-y',
          background:
            theme === 'dark'
              ? 'radial-gradient(circle at 50% 42%, rgba(96,165,250,0.16), rgba(19,24,38,0.96) 68%)'
              : 'radial-gradient(circle at 50% 42%, rgba(37,99,235,0.09), rgba(255,255,255,0.98) 70%)',
        }}
      >
        {/* Top Interactive Hint Pill */}
        <div className="pointer-events-none absolute top-4 left-4 z-10 inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-glass)] px-3 py-1.5 text-[11px] font-medium text-[var(--ink-secondary)] backdrop-blur-md">
          <Move className="h-3 w-3 text-[#2563EB] dark:text-[#60A5FA]" aria-hidden="true" />
          <span>Drag to move · Click to interact</span>
        </div>

        {/* Speech Bubble Popover */}
        <AnimatePresence>
          {speechText && (
            <motion.div
              initial={{ opacity: 0, y: 8, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.95 }}
              transition={{ duration: 0.22 }}
              role="status"
              aria-live="polite"
              className="studio-glass pointer-events-none absolute top-4 right-4 z-20 rounded-full px-3.5 py-1.5 text-xs font-medium text-[var(--ink-primary)]"
            >
              {speechText}
            </motion.div>
          )}
        </AnimatePresence>

        {webglReady ? (
          <RobotCanvasErrorBoundary fallback={<StaticCompanionFallback />}>
            <Canvas
              dpr={[1, Math.min(dpr, 1.75)]}
              camera={{ position: [0, 0.12, 4.4], fov: 38 }}
              gl={{
                antialias: true,
                powerPreference: 'high-performance',
                alpha: true,
              }}
            >
              <PerformanceMonitor
                onDecline={() => setDpr(1)}
                onIncline={() => {
                  if (window.innerWidth >= 768) setDpr(1.5)
                }}
              />

              <ambientLight intensity={theme === 'dark' ? 0.55 : 0.7} />
              <directionalLight
                position={[3.5, 5, 4]}
                intensity={theme === 'dark' ? 1.45 : 1.85}
                color="#ffffff"
              />
              <directionalLight
                position={[-4, 2, -2]}
                intensity={theme === 'dark' ? 0.95 : 0.65}
                color={theme === 'dark' ? '#60A5FA' : '#93C5FD'}
              />

              <Environment resolution={128}>
                <Lightformer
                  form="rect"
                  intensity={theme === 'dark' ? 1.6 : 2.2}
                  position={[0, 4, 2]}
                  rotation={[Math.PI / 2, 0, 0]}
                  scale={[6, 3, 1]}
                  color="#ffffff"
                />
                <Lightformer
                  form="circle"
                  intensity={theme === 'dark' ? 1.4 : 1.1}
                  position={[-4, 1.5, 2]}
                  scale={2.5}
                  color={theme === 'dark' ? '#60A5FA' : '#DBEAFE'}
                />
                <Lightformer
                  form="rect"
                  intensity={theme === 'dark' ? 0.9 : 1.2}
                  position={[4, -1, 1]}
                  rotation={[0, -Math.PI / 2, 0]}
                  scale={[3, 2, 1]}
                  color={theme === 'dark' ? '#F59E0B' : '#FEF3C7'}
                />
              </Environment>

              <StudioBot
                theme={theme}
                gesture={gesture}
                gestureTrigger={gestureTrigger}
                reducedMotion={reducedMotion}
                motionRef={motionRef}
                onBotClick={handleBotClick}
                onGestureComplete={() => setGesture('idle')}
              />

              <ContactShadows
                position={[0, -1.48, 0]}
                opacity={theme === 'dark' ? 0.52 : 0.26}
                scale={6.2}
                blur={2.2}
                far={3.4}
                resolution={256}
                color={theme === 'dark' ? '#02040A' : '#1E293B'}
              />
            </Canvas>
          </RobotCanvasErrorBoundary>
        ) : (
          <StaticCompanionFallback />
        )}
      </div>

      {/* Interactive Gesture Dock */}
      <div
        role="group"
        aria-label="Robot gesture controls"
        className="studio-glass mt-4 flex flex-wrap items-center justify-center gap-1.5 rounded-2xl p-1.5"
      >
        {GESTURES.map((item) => {
          const Icon = item.icon
          const isActive = gesture === item.id
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => triggerGesture(item.id)}
              aria-pressed={isActive}
              className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-3 text-xs font-medium transition-all duration-150 active:scale-[0.97] ${
                isActive
                  ? 'bg-[#2563EB] text-white shadow-sm dark:bg-[#60A5FA] dark:text-[#0B0E17]'
                  : 'text-[var(--ink-secondary)] hover:bg-[var(--bg-secondary)] hover:text-[var(--ink-primary)]'
              }`}
            >
              <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{item.label}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
