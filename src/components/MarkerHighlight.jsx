import { useState, useEffect } from 'react'

const MarkerHighlight = ({
  children,
  active = true,
  animateOnMount = false,
  delayMs = 0,
  className = '',
}) => {
  const [mountedVisible, setMountedVisible] = useState(!animateOnMount)

  useEffect(() => {
    if (!animateOnMount) return
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) {
      setMountedVisible(true)
      return
    }
    setMountedVisible(false)
    const rafId = requestAnimationFrame(() => {
      setMountedVisible(true)
    })
    return () => cancelAnimationFrame(rafId)
  }, [animateOnMount])

  const isVisible = active && mountedVisible

  return (
    <span className={`relative inline-block px-1.5 py-0.5 ${className}`}>
      <svg
        viewBox="0 0 200 40"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="marker-wipe pointer-events-none absolute -inset-x-0.5 inset-y-0 w-[calc(100%+4px)] h-full z-0"
        style={{
          clipPath: isVisible ? 'inset(0 0% 0 0)' : 'inset(0 100% 0 0)',
          transitionDelay: isVisible && delayMs ? `${delayMs}ms` : '0ms',
        }}
      >
        <path
          d="M6,7 C44,4 118,6 196,4.5 C198.5,14 195.5,25 193,34.5 C132,36.5 56,33.5 2,36 C4.5,26 3.5,15.5 6,7 Z"
          fill="#D6FF2B"
        />
        <path
          d="M3.5,10.5 C68,7.5 142,9 198,8 L195,31.5 C128,33.5 58,30.5 1,32.5 Z"
          fill="#D6FF2B"
          fillOpacity="0.45"
        />
      </svg>
      <span className="relative z-10">{children}</span>
    </span>
  )
}

export default MarkerHighlight
