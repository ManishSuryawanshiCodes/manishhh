import { type ReactNode, useEffect, useRef, useState } from 'react'

interface RevealProps {
  children: ReactNode
  delay?: number
  className?: string
}

export function Reveal({ children, delay = 0, className = '' }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState<boolean>(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false,
  )

  useEffect(() => {
    if (visible) return
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { rootMargin: '-48px 0px' },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [visible])

  return (
    <div
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translate3d(0, 0, 0)' : 'translate3d(0, 18px, 0)',
        transition: `opacity var(--dur-reveal) var(--ease-editorial) ${delay}s, transform var(--dur-reveal) var(--ease-editorial) ${delay}s`,
      }}
      className={className}
    >
      {children}
    </div>
  )
}

interface MagneticCTAProps {
  children: ReactNode
  className?: string
}

export function MagneticCTA({ children, className = '' }: MagneticCTAProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [offset, setOffset] = useState({ x: 0, y: 0 })

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const relX = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2)
    const relY = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2)
    setOffset({
      x: Math.max(-6, Math.min(6, relX * 6)),
      y: Math.max(-6, Math.min(6, relY * 6)),
    })
  }

  const handlePointerLeave = () => {
    setOffset({ x: 0, y: 0 })
  }

  return (
    <div
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
        transition: 'transform var(--dur-micro) var(--ease-editorial)',
      }}
      className={`inline-block ${className}`}
    >
      {children}
    </div>
  )
}

interface CountUpMetricProps {
  prefix?: string
  target: number
  suffix?: string
  decimals?: number
  formatCommas?: boolean
}

export function CountUpMetric({
  prefix = '',
  target,
  suffix = '',
  decimals = 0,
  formatCommas = false,
}: CountUpMetricProps) {
  const spanRef = useRef<HTMLSpanElement>(null)
  const [inView, setInView] = useState(false)
  const reducedMotion =
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  const [displayValue, setDisplayValue] = useState<number>(() => (reducedMotion ? target : 0))

  useEffect(() => {
    if (reducedMotion) return
    const el = spanRef.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true)
          observer.disconnect()
        }
      },
      { rootMargin: '-40px 0px' },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [reducedMotion])

  useEffect(() => {
    if (!inView || reducedMotion) return

    let rafId = 0
    const start = performance.now()
    const duration = 550

    const step = (now: number) => {
      const progress = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplayValue(target * eased)
      if (progress < 1) {
        rafId = requestAnimationFrame(step)
      } else {
        setDisplayValue(target)
      }
    }

    rafId = requestAnimationFrame(step)
    return () => cancelAnimationFrame(rafId)
  }, [inView, reducedMotion, target])

  const shownValue = reducedMotion ? target : displayValue
  const formatted =
    decimals > 0
      ? shownValue.toFixed(decimals)
      : formatCommas
        ? Math.round(shownValue).toLocaleString('en-US')
        : String(Math.round(shownValue))

  return (
    <span ref={spanRef}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  )
}
