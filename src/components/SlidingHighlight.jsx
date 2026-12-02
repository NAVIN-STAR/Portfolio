import { useState, useRef, useEffect } from 'react'

export function useSlidingHighlight(options = {}) {
  const { persistentIndex = null } = options
  const [hoveredIndex, setHoveredIndex] = useState(null)
  const [rect, setRect] = useState({ left: 0, top: 0, width: 0, height: 0 })
  const [shouldGlide, setShouldGlide] = useState(false)
  const itemRefs = useRef([])
  const prevIndexRef = useRef(null)

  const activeIndex = hoveredIndex !== null ? hoveredIndex : persistentIndex

  useEffect(() => {
    const prev = prevIndexRef.current
    prevIndexRef.current = activeIndex

    if (activeIndex === null) {
      setShouldGlide(false)
      return
    }

    const el = itemRefs.current[activeIndex]
    if (!el) return

    const updateRect = () => {
      setRect({
        left: el.offsetLeft,
        top: el.offsetTop,
        width: el.offsetWidth,
        height: el.offsetHeight,
      })
    }

    updateRect()

    let rafId = 0
    if (prev === null) {
      setShouldGlide(false)
      rafId = requestAnimationFrame(() => {
        setShouldGlide(true)
      })
    } else {
      setShouldGlide(true)
    }

    window.addEventListener('resize', updateRect)

    let resizeObserver
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(updateRect)
      resizeObserver.observe(el)
    }

    return () => {
      if (rafId) cancelAnimationFrame(rafId)
      window.removeEventListener('resize', updateRect)
      if (resizeObserver) resizeObserver.disconnect()
    }
  }, [activeIndex])

  const getContainerProps = () => ({
    onMouseLeave: () => setHoveredIndex(null),
  })

  const getItemProps = (index) => ({
    ref: (el) => {
      itemRefs.current[index] = el
    },
    onPointerEnter: (e) => {
      if (e.pointerType !== 'touch') {
        setHoveredIndex(index)
      }
    },
  })

  return {
    activeIndex,
    hoveredIndex,
    rect,
    shouldGlide,
    getContainerProps,
    getItemProps,
  }
}

export const SlidingHighlightBackdrop = ({
  activeIndex,
  rect,
  shouldGlide,
  highlightClassName = 'bg-chartreuse/20',
}) => (
  <div
    aria-hidden="true"
    className={`pointer-events-none absolute left-0 top-0 z-0 ${highlightClassName} transition-[transform,width,height,opacity] ease-[cubic-bezier(0.22,1.12,0.36,1)] motion-reduce:transition-none`}
    style={{
      transform: `translate3d(${rect.left}px, ${rect.top}px, 0)`,
      width: `${rect.width}px`,
      height: `${rect.height}px`,
      opacity: activeIndex !== null ? 1 : 0,
      transitionDuration: shouldGlide
        ? '360ms, 360ms, 360ms, 200ms'
        : '0ms, 0ms, 0ms, 200ms',
    }}
  />
)
