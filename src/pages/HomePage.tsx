import { lazy, Suspense, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { Hero } from '../components/sections/Hero'
import { NumbersSection } from '../components/sections/NumbersSection'
import { SelectedWorkSection } from '../components/sections/SelectedWorkSection'

const ExperienceSection = lazy(() =>
  import('../components/sections/ExperienceSection').then((m) => ({
    default: m.ExperienceSection,
  })),
)
const StackSection = lazy(() =>
  import('../components/sections/StackSection').then((m) => ({
    default: m.StackSection,
  })),
)
const ContactSection = lazy(() =>
  import('../components/sections/ContactSection').then((m) => ({
    default: m.ContactSection,
  })),
)

export function HomePage() {
  const location = useLocation()

  useEffect(() => {
    if (location.hash) {
      const target = document.querySelector(location.hash)
      if (target) {
        requestAnimationFrame(() => {
          target.scrollIntoView({ behavior: 'auto' })
        })
      }
    }
  }, [location.hash])

  return (
    <div>
      <Hero />
      <SelectedWorkSection />
      <NumbersSection />
      <Suspense fallback={<div aria-hidden="true" className="min-h-[1600px]" />}>
        <ExperienceSection />
        <StackSection />
        <ContactSection />
      </Suspense>
    </div>
  )
}
