import { useEffect } from 'react'
import { embeddingState } from '../components/canvas/embeddingState'

/**
 * Syncs scroll progress to `embeddingState.targetScroll` cleanly using a
 * passive native scroll listener everywhere, and lazily boots Lenis + GSAP
 * ScrollTrigger only on wide fine-pointer viewports without reduced motion.
 */
export function useLenisScroll() {
  useEffect(() => {
    const updateNativeProgress = () => {
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1,
      )
      embeddingState.targetScroll = Math.min(Math.max(window.scrollY / maxScroll, 0), 1)
    }

    updateNativeProgress()
    window.addEventListener('scroll', updateNativeProgress, { passive: true })

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const wideDesktop = window.matchMedia('(min-width: 1024px) and (pointer: fine)').matches

    if (reducedMotion || !wideDesktop) {
      return () => {
        window.removeEventListener('scroll', updateNativeProgress)
      }
    }

    let cancelled = false
    let cleanupLenis: (() => void) | undefined

    const timer = window.setTimeout(() => {
      void (async () => {
        const [{ default: gsap }, { ScrollTrigger }, { default: Lenis }] = await Promise.all([
          import('gsap'),
          import('gsap/ScrollTrigger'),
          import('lenis'),
        ])
        if (cancelled) return

        gsap.registerPlugin(ScrollTrigger)
        const lenis = new Lenis({
          duration: 1.1,
          easing: (t) => 1 - Math.pow(1 - t, 3),
          smoothWheel: true,
        })

        lenis.on('scroll', (e: { progress?: number }) => {
          if (typeof e.progress === 'number' && Number.isFinite(e.progress)) {
            embeddingState.targetScroll = Math.min(Math.max(e.progress, 0), 1)
          } else {
            updateNativeProgress()
          }
          ScrollTrigger.update()
        })

        const trigger = ScrollTrigger.create({
          trigger: document.documentElement,
          start: 'top top',
          end: 'bottom bottom',
          onUpdate: (self) => {
            embeddingState.targetScroll = self.progress
          },
        })

        const tick = (time: number) => {
          lenis.raf(time * 1000)
        }
        gsap.ticker.add(tick)
        gsap.ticker.lagSmoothing(0)

        cleanupLenis = () => {
          gsap.ticker.remove(tick)
          trigger.kill()
          lenis.destroy()
        }
      })()
    }, 150)

    return () => {
      cancelled = true
      window.clearTimeout(timer)
      window.removeEventListener('scroll', updateNativeProgress)
      cleanupLenis?.()
    }
  }, [])
}
