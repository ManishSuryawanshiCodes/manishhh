import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { embeddingState } from '../components/canvas/embeddingState'

gsap.registerPlugin(ScrollTrigger)

/**
 * Connects Lenis smooth scrolling + GSAP ScrollTrigger to the shared
 * `embeddingState.targetScroll` uniform (`0..1`), disabling smooth scroll
 * automatically when `prefers-reduced-motion: reduce` is active.
 */
export function useLenisScroll() {
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const reducedMotion = mq.matches

    const updateNativeProgress = () => {
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1,
      )
      embeddingState.targetScroll = Math.min(Math.max(window.scrollY / maxScroll, 0), 1)
    }

    if (reducedMotion) {
      updateNativeProgress()
      window.addEventListener('scroll', updateNativeProgress, { passive: true })
      return () => {
        window.removeEventListener('scroll', updateNativeProgress)
      }
    }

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

    return () => {
      gsap.ticker.remove(tick)
      trigger.kill()
      lenis.destroy()
    }
  }, [])
}
