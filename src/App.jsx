import { useState, useEffect } from 'react'
import Navigation from './components/Navigation'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Crosshair from './components/Crosshair'

function App() {
  const [activeSection, setActiveSection] = useState('hero')
  const [scrollProgress, setScrollProgress] = useState(0)
  const [showGrid, setShowGrid] = useState(false)

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      element.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      })
    }
  }

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (
        (e.key === 'g' || e.key === 'G') &&
        !e.metaKey &&
        !e.ctrlKey &&
        !e.altKey &&
        !/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)
      ) {
        setShowGrid((prev) => !prev)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  useEffect(() => {
    const sections = ['hero', 'about', 'experience', 'projects', 'contact']
    let ticking = false

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const maxScroll = document.documentElement.scrollHeight - window.innerHeight
          const progress = maxScroll > 0 ? Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100)) : 0
          setScrollProgress(progress)

          const scrollPosition = window.scrollY + 120
          for (let i = sections.length - 1; i >= 0; i--) {
            const el = document.getElementById(sections[i])
            if (el && scrollPosition >= el.offsetTop) {
              setActiveSection((prev) => (prev !== sections[i] ? sections[i] : prev))
              break
            }
          }
          ticking = false
        })
        ticking = true
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="min-h-screen bg-paper text-ink-primary font-sans antialiased">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:px-4 focus:py-2 focus:bg-chartreuse focus:text-ink-primary focus:border focus:border-ink-primary focus:text-xs focus:font-mono focus:uppercase focus:font-semibold"
      >
        Skip to content
      </a>

      {/* Optional 12-column Swiss Layout Grid Overlay (toggle via G key) */}
      {showGrid && (
        <div className="fixed inset-0 pointer-events-none z-40" aria-hidden="true">
          <div className="ledger-container h-full">
            <div className="grid grid-cols-12 gap-4 sm:gap-6 h-full">
              {Array.from({ length: 12 }).map((_, idx) => (
                <div
                  key={idx}
                  className="h-full bg-chartreuse/20 border-x border-ink-primary/20"
                />
              ))}
            </div>
          </div>
        </div>
      )}

      <Crosshair
        color="#0F0F0E"
        targetEffect="lock"
        thickness={1}
        opacity={0.85}
        smoothing={0.35}
        showCoordinates
        lineStyle="solid"
        blendMode="normal"
        gap={0}
        fade={0}
        clickPulse
        hideCursor={false}
      />

      <Navigation
        activeSection={activeSection}
        scrollToSection={scrollToSection}
        scrollProgress={scrollProgress}
      />

      <main id="main-content">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Contact />
      </main>

      <footer className="bg-paper pb-10">
        <div className="ledger-container">
          <div className="border-t border-ink-primary pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs font-mono text-ink-muted">
            <span className="uppercase tracking-wider">
              AI/ML &amp; PYTHON BACKEND ENGINEER
            </span>
            <span className="tabular-nums text-ink-primary">
              © {new Date().getFullYear()} NABIN ACHARYA
            </span>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
