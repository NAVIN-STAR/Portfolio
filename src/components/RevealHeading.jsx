import { useState, useEffect, useRef } from 'react'

const RevealHeading = ({ children, delayMs = 0, immediate = false }) => {
  const [visible, setVisible] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) {
      setVisible(true)
      return
    }

    if (immediate) {
      const rafId = requestAnimationFrame(() => setVisible(true))
      return () => cancelAnimationFrame(rafId)
    }

    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true)
            observer.disconnect()
          }
        })
      },
      { threshold: 0.2 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [immediate])

  return (
    <span ref={ref} className="block overflow-hidden pb-[0.06em]">
      <span
        className="reveal-rise block"
        style={{
          transform: visible ? 'translateY(0)' : 'translateY(105%)',
          opacity: visible ? 1 : 0,
          transitionDelay: visible && delayMs ? `${delayMs}ms` : '0ms',
        }}
      >
        {children}
      </span>
    </span>
  )
}

export default RevealHeading
