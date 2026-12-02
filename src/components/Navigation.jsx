import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'
import { useSlidingHighlight, SlidingHighlightBackdrop } from './SlidingHighlight'

const SECTION_META = {
  hero: { index: '01', label: 'HERO' },
  about: { index: '02', label: 'ABOUT' },
  experience: { index: '03', label: 'WORK' },
  projects: { index: '04', label: 'PROJECTS' },
  contact: { index: '05', label: 'CONTACT' },
}

function getIstParts() {
  const formatted = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).format(new Date())
  const [hours = '00', minutes = '00', seconds = '00'] = formatted.split(':')
  return { hours, minutes, seconds }
}

const FlipUnit = ({ value }) => {
  const [current, setCurrent] = useState(value)
  const [previous, setPrevious] = useState(value)
  const [flipKey, setFlipKey] = useState(0)

  useEffect(() => {
    if (value === current) return
    setPrevious(current)
    setCurrent(value)
    setFlipKey((k) => k + 1)
  }, [value, current])

  return (
    <span className="flip-card relative inline-block h-[32px] w-[34px] xl:h-[34px] xl:w-[44px] border border-ink-primary bg-ink-primary text-paper font-mono text-sm xl:text-base font-bold tabular-nums select-none overflow-hidden">
      <span className="absolute inset-x-0 top-0 h-1/2 overflow-hidden bg-ink-primary">
        <span className="flex h-[30px] xl:h-[32px] w-full items-center justify-center leading-none">
          {current}
        </span>
      </span>

      <span className="absolute inset-x-0 bottom-0 h-1/2 overflow-hidden bg-ink-primary">
        <span className="flex h-[30px] xl:h-[32px] w-full -translate-y-1/2 items-center justify-center leading-none">
          {previous}
        </span>
      </span>

      {flipKey > 0 && (
        <span
          key={`top-${flipKey}`}
          className="flip-top absolute inset-x-0 top-0 h-1/2 overflow-hidden bg-ink-primary z-10"
        >
          <span className="flex h-[30px] xl:h-[32px] w-full items-center justify-center leading-none">
            {previous}
          </span>
        </span>
      )}

      {flipKey > 0 && (
        <span
          key={`bot-${flipKey}`}
          className="flip-bottom absolute inset-x-0 bottom-0 h-1/2 overflow-hidden bg-ink-primary z-10"
        >
          <span className="flex h-[30px] xl:h-[32px] w-full -translate-y-1/2 items-center justify-center leading-none">
            {current}
          </span>
        </span>
      )}

      <span
        className="pointer-events-none absolute inset-x-0 top-1/2 h-px -translate-y-px bg-paper/25 z-20"
        aria-hidden="true"
      />
    </span>
  )
}

const Navigation = ({
  activeSection,
  scrollToSection,
  scrollProgress = 0,
}) => {
  const [isOpen, setIsOpen] = useState(false)
  const [istParts, setIstParts] = useState(() => getIstParts())
  const activeMeta = SECTION_META[activeSection] || SECTION_META.hero

  useEffect(() => {
    const intervalId = setInterval(() => {
      setIstParts(getIstParts())
    }, 1000)
    return () => clearInterval(intervalId)
  }, [])

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen])

  const navItems = [
    { id: 'about', label: 'ABOUT' },
    { id: 'experience', label: 'WORK' },
    { id: 'projects', label: 'PROJECTS' },
    { id: 'contact', label: 'CONTACT' },
  ]

  const activeNavIdx = navItems.findIndex((item) => item.id === activeSection)
  const navHighlight = useSlidingHighlight({
    persistentIndex: activeNavIdx >= 0 ? activeNavIdx : null,
  })

  const handleNavClick = (sectionId) => {
    scrollToSection(sectionId)
    setIsOpen(false)
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-paper border-b border-ink-primary">
      <div className="ledger-container">
        <nav
          className="grid grid-cols-[1fr_auto] lg:grid-cols-[1fr_auto_1fr] items-stretch h-12 font-mono text-xs border-x border-ink-primary"
          aria-label="Main Navigation"
        >
          {/* Left Zone: Identity & Active Section Indicator */}
          <div className="justify-self-start flex items-stretch divide-x divide-rule border-r border-rule min-w-0">
            <button
              onClick={() => handleNavClick('hero')}
              className="px-4 sm:px-5 flex items-center font-display text-sm tracking-tight text-ink-primary hover:bg-paper-elevated transition-colors duration-150 whitespace-nowrap"
              aria-label="Scroll to top of page"
            >
              NABINA ACHARYA
            </button>

            <div
              className="hidden lg:flex items-center gap-1.5 px-3 uppercase tracking-wider whitespace-nowrap tabular-nums"
              aria-label={`Current section ${activeMeta.index} of 05: ${activeMeta.label}`}
            >
              <span className="text-ink-muted">{activeMeta.index} / 05</span>
              <span className="text-ink-primary font-semibold">{activeMeta.label}</span>
            </div>
          </div>

          {/* Centre Zone: Live Split-Flap IST Clock */}
          <div
            className="hidden lg:flex justify-self-center items-center justify-center gap-1 xl:gap-1.5 px-4"
            title="Current time (IST / UTC+5:30)"
            aria-label={`Current IST time ${istParts.hours}:${istParts.minutes}:${istParts.seconds}`}
          >
            <FlipUnit value={istParts.hours} />
            <span className="font-mono font-bold text-sm text-ink-primary" aria-hidden="true">:</span>
            <FlipUnit value={istParts.minutes} />
            <span className="font-mono font-bold text-sm text-ink-primary" aria-hidden="true">:</span>
            <FlipUnit value={istParts.seconds} />
            <span className="ml-1.5 font-mono text-xs font-semibold text-ink-muted tracking-wider">
              IST
            </span>
          </div>

          {/* Right Zone: Navigation Links (Desktop) */}
          <div
            {...navHighlight.getContainerProps()}
            className="relative hidden md:flex justify-self-end items-stretch divide-x divide-rule border-l border-rule bg-paper"
          >
            <SlidingHighlightBackdrop
              activeIndex={navHighlight.activeIndex}
              rect={navHighlight.rect}
              shouldGlide={navHighlight.shouldGlide}
              highlightClassName="bg-chartreuse"
            />

            {navItems.map((item, idx) => {
              const isActive = activeSection === item.id
              const isHighlighted = navHighlight.activeIndex === idx
              const itemProps = navHighlight.getItemProps(idx)
              return (
                <button
                  key={item.id}
                  ref={itemProps.ref}
                  onPointerEnter={itemProps.onPointerEnter}
                  onClick={() => handleNavClick(item.id)}
                  className={`relative z-10 px-3.5 xl:px-4 flex items-center uppercase tracking-wider bg-transparent transition-colors duration-300 motion-reduce:transition-none whitespace-nowrap ${
                    isActive
                      ? 'text-ink-primary font-semibold'
                      : isHighlighted
                        ? 'text-ink-primary'
                        : 'text-ink-muted hover:text-ink-primary'
                  }`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {item.label}
                </button>
              )
            })}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden justify-self-end flex items-center gap-2 px-4 border-l border-rule text-ink-primary hover:bg-paper-elevated transition-colors duration-150 uppercase tracking-wider"
            aria-expanded={isOpen}
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-controls="mobile-navigation-menu"
          >
            <span>{isOpen ? 'CLOSE' : 'MENU'}</span>
            {isOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </nav>

        {/* Mobile Menu Dropdown */}
        {isOpen && (
          <div
            id="mobile-navigation-menu"
            className="md:hidden border-x border-t border-ink-primary bg-paper divide-y divide-rule font-mono text-xs"
          >
            {navItems.map((item) => {
              const isActive = activeSection === item.id
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`flex items-center justify-between w-full px-5 py-3 text-left uppercase tracking-wider transition-colors duration-150 ${
                    isActive
                      ? 'bg-chartreuse text-ink-primary font-semibold'
                      : 'text-ink-primary hover:bg-paper-elevated'
                  }`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  <span>{item.label}</span>
                  {isActive && <span>ACTIVE</span>}
                </button>
              )
            })}
          </div>
        )}
      </div>

      {/* Scroll Progress Indicator along header bottom */}
      <div
        className="h-[3px] bg-chartreuse border-t border-ink-primary/20 transition-[width] duration-75"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />
    </header>
  )
}

export default Navigation
