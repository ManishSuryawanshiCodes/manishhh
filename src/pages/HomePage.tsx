import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ContactSection } from '../components/sections/ContactSection'
import { ExperienceSection } from '../components/sections/ExperienceSection'
import { Hero } from '../components/sections/Hero'
import { NumbersSection } from '../components/sections/NumbersSection'
import { SelectedWorkSection } from '../components/sections/SelectedWorkSection'
import { StackSection } from '../components/sections/StackSection'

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
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
    >
      <Hero />
      <SelectedWorkSection />
      <NumbersSection />
      <ExperienceSection />
      <StackSection />
      <ContactSection />
    </motion.div>
  )
}
