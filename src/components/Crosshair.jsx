import { useEffect, useRef, useState } from 'react'

const DEFAULT_TARGET_SELECTOR = 'a, button, [role="button"]'
const BRACKET_SIZE = 8
const BRACKET_PAD = 4

function clamp(val, min, max) {
  return Math.min(max, Math.max(min, val))
}

function formatCoord(value) {
  return String(Math.max(0, Math.round(value))).padStart(4, '0')
}

const Crosshair = ({
  containerRef = null,
  color = '#0F0F0E',
  targetEffect = 'lock',
  targetSelector = DEFAULT_TARGET_SELECTOR,
  thickness = 1,
  opacity = 0.85,
  smoothing = 0.35,
  showCoordinates = true,
  lineStyle = 'solid',
  blendMode = 'normal',
  gap = 0,
  fade = 0,
  clickPulse = true,
  hideCursor = false,
}) => {
  const [enabled, setEnabled] = useState(false)

  const rootRef = useRef(null)
  const lineLeftRef = useRef(null)
  const lineRightRef = useRef(null)
  const lineTopRef = useRef(null)
  const lineBottomRef = useRef(null)
  const reticleRef = useRef(null)
  const dotRef = useRef(null)
  const pulseRef = useRef(null)
  const hudRef = useRef(null)
  const coordTextRef = useRef(null)
  const bracketsRef = useRef({ tl: null, tr: null, bl: null, br: null })

  useEffect(() => {
    if (typeof window === 'undefined') return
    const pointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)')
    const syncPointerSupport = () => setEnabled(pointerQuery.matches)
    syncPointerSupport()

    pointerQuery.addEventListener('change', syncPointerSupport)
    return () => pointerQuery.removeEventListener('change', syncPointerSupport)
  }, [])

  useEffect(() => {
    if (!enabled || typeof window === 'undefined') return

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    let prefersReducedMotion = motionQuery.matches
    const onMotionChange = (e) => {
      prefersReducedMotion = e.matches
    }
    motionQuery.addEventListener('change', onMotionChange)

    const containerEl = containerRef?.current || null
    const eventTarget = containerEl || window

    const cursorTargetEl = containerEl || document.documentElement
    const prevCursor = cursorTargetEl.style.cursor
    if (hideCursor) {
      cursorTargetEl.style.cursor = 'none'
    }

    const pointer = { x: 0, y: 0, clientX: 0, clientY: 0, active: false }
    const current = { x: 0, y: 0 }
    const lock = {
      active: false,
      target: null,
      left: 0,
      top: 0,
      right: 0,
      bottom: 0,
      width: 0,
      height: 0,
      curLeft: 0,
      curTop: 0,
      curRight: 0,
      curBottom: 0,
      lastLostTime: 0,
      lastCenterX: 0,
      lastCenterY: 0,
    }

    let rafId = 0
    let lastTime = 0
    let pulseAnim = null

    const getBounds = () => {
      if (containerEl) {
        return containerEl.getBoundingClientRect()
      }
      return {
        left: 0,
        top: 0,
        width: window.innerWidth,
        height: window.innerHeight,
      }
    }

    const clearLockedTarget = () => {
      if (lock.active) {
        const inset = Math.min(4, lock.width / 4, lock.height / 4)
        lock.lastLostTime = performance.now()
        lock.lastCenterX = (lock.left + lock.right + BRACKET_SIZE) / 2
        lock.lastCenterY = (lock.top + lock.bottom + BRACKET_SIZE) / 2
        lock.left += inset
        lock.top += inset
        lock.right -= inset
        lock.bottom -= inset
      }
      lock.active = false
      lock.target = null
    }

    const updateLockedTarget = (el, { isScroll = false } = {}) => {
      if (targetEffect === 'none') {
        clearLockedTarget()
        return
      }

      const candidate = el?.closest?.(targetSelector) || null
      const targetEl = candidate && !candidate.closest('header') ? candidate : null
      if (!targetEl) {
        clearLockedTarget()
        return
      }

      const bounds = getBounds()
      const rect = targetEl.getBoundingClientRect()
      const nextLeft = rect.left - bounds.left - BRACKET_PAD
      const nextTop = rect.top - bounds.top - BRACKET_PAD
      const nextRight = rect.right - bounds.left + BRACKET_PAD - BRACKET_SIZE
      const nextBottom = rect.bottom - bounds.top + BRACKET_PAD - BRACKET_SIZE
      const centerX = rect.left - bounds.left + rect.width / 2
      const centerY = rect.top - bounds.top + rect.height / 2
      const sameTarget = lock.target === targetEl

      if (isScroll && sameTarget) {
        lock.curLeft = nextLeft
        lock.curTop = nextTop
        lock.curRight = nextRight
        lock.curBottom = nextBottom
      } else if (!lock.active) {
        const recentlyLeft = performance.now() - lock.lastLostTime < 220
        const nearPrevious =
          Math.hypot(centerX - lock.lastCenterX, centerY - lock.lastCenterY) < 280

        if (!(recentlyLeft && nearPrevious)) {
          const entrySpread = prefersReducedMotion ? 0 : 6
          lock.curLeft = nextLeft - entrySpread
          lock.curTop = nextTop - entrySpread
          lock.curRight = nextRight + entrySpread
          lock.curBottom = nextBottom + entrySpread
        }
      }

      lock.active = true
      lock.target = targetEl
      lock.left = nextLeft
      lock.top = nextTop
      lock.right = nextRight
      lock.bottom = nextBottom
      lock.width = Math.round(rect.width)
      lock.height = Math.round(rect.height)
    }

    const setVisibility = (isVisible) => {
      if (rootRef.current) {
        rootRef.current.style.opacity = isVisible ? String(opacity) : '0'
      }
    }

    const onPointerMove = (e) => {
      const bounds = getBounds()
      const localX = clamp(e.clientX - bounds.left, 0, bounds.width)
      const localY = clamp(e.clientY - bounds.top, 0, bounds.height)

      if (!pointer.active) {
        current.x = localX
        current.y = localY
      }

      pointer.x = localX
      pointer.y = localY
      pointer.clientX = e.clientX
      pointer.clientY = e.clientY
      pointer.active = true

      updateLockedTarget(e.target)
      setVisibility(true)
    }

    const onPointerDown = (e) => {
      if (!clickPulse || prefersReducedMotion || !pulseRef.current) return
      const bounds = getBounds()
      const px = clamp(e.clientX - bounds.left, 0, bounds.width)
      const py = clamp(e.clientY - bounds.top, 0, bounds.height)

      if (pulseAnim) {
        pulseAnim.cancel()
      }
      pulseAnim = pulseRef.current.animate(
        [
          {
            transform: `translate3d(${px - 14}px, ${py - 14}px, 0) scale(0.35)`,
            opacity: 0.9,
          },
          {
            transform: `translate3d(${px - 14}px, ${py - 14}px, 0) scale(1.35)`,
            opacity: 0,
          },
        ],
        {
          duration: 320,
          easing: 'cubic-bezier(0.23, 1, 0.32, 1)',
          fill: 'forwards',
        }
      )
    }

    const onScroll = () => {
      if (!pointer.active) return
      const elUnderPointer = document.elementFromPoint(pointer.clientX, pointer.clientY)
      updateLockedTarget(elUnderPointer, { isScroll: true })
    }

    const onLeave = () => {
      pointer.active = false
      lock.active = false
      lock.target = null
      setVisibility(false)
    }

    const tick = (timestamp) => {
      const dt = lastTime ? Math.min(64, timestamp - lastTime) : 16.67
      lastTime = timestamp

      if (pointer.active) {
        // Frame-rate independent exponential smoothing; smoothing=0 snaps instantly
        const factor =
          prefersReducedMotion || smoothing <= 0
            ? 1
            : 1 - Math.exp(-dt / (smoothing * 180))

        current.x += (pointer.x - current.x) * factor
        current.y += (pointer.y - current.y) * factor

        const glitchX =
          targetEffect === 'glitch' && lock.active && !prefersReducedMotion
            ? (Math.random() - 0.5) * 3
            : 0
        const glitchY =
          targetEffect === 'glitch' && lock.active && !prefersReducedMotion
            ? (Math.random() - 0.5) * 3
            : 0

        const drawX = current.x + glitchX
        const drawY = current.y + glitchY
        const halfThick = thickness / 2

        if (gap > 0) {
          if (lineLeftRef.current) {
            lineLeftRef.current.style.transform = `translate3d(${drawX - gap}px, ${drawY - halfThick}px, 0) translateX(-100%)`
          }
          if (lineRightRef.current) {
            lineRightRef.current.style.transform = `translate3d(${drawX + gap}px, ${drawY - halfThick}px, 0)`
          }
          if (lineTopRef.current) {
            lineTopRef.current.style.transform = `translate3d(${drawX - halfThick}px, ${drawY - gap}px, 0) translateY(-100%)`
          }
          if (lineBottomRef.current) {
            lineBottomRef.current.style.transform = `translate3d(${drawX - halfThick}px, ${drawY + gap}px, 0)`
          }
        } else {
          if (lineLeftRef.current) {
            lineLeftRef.current.style.transform = `translate3d(0, ${drawY - halfThick}px, 0)`
          }
          if (lineTopRef.current) {
            lineTopRef.current.style.transform = `translate3d(${drawX - halfThick}px, 0, 0)`
          }
        }

        if (reticleRef.current) {
          reticleRef.current.style.transform = `translate3d(${drawX - 8}px, ${drawY - 8}px, 0)`
        }
        if (dotRef.current) {
          dotRef.current.style.opacity = lock.active ? '1' : '0'
        }

        const bounds = getBounds()
        if (showCoordinates && hudRef.current && coordTextRef.current) {
          const hudWidth = hudRef.current.offsetWidth || 128
          const hudHeight = hudRef.current.offsetHeight || 22
          const flipX = drawX + hudWidth + 22 > bounds.width
          const flipY = drawY + hudHeight + 22 > bounds.height
          const hudX = flipX ? drawX - hudWidth - 12 : drawX + 12
          const hudY = flipY ? drawY - hudHeight - 12 : drawY + 12

          hudRef.current.style.transform = `translate3d(${hudX}px, ${hudY}px, 0)`
          const baseText = `X ${formatCoord(current.x)}  Y ${formatCoord(current.y)}`
          coordTextRef.current.textContent =
            lock.active && targetEffect === 'lock'
              ? `${baseText} · ${lock.width}×${lock.height}`
              : baseText
        }

        const { tl, tr, bl, br } = bracketsRef.current
        if (tl && tr && bl && br) {
          const bracketFactor =
            prefersReducedMotion || smoothing <= 0
              ? 1
              : 1 - Math.exp(-dt / (smoothing * 120))

          if (lock.active && targetEffect === 'lock') {
            lock.curLeft += (lock.left - lock.curLeft) * bracketFactor
            lock.curTop += (lock.top - lock.curTop) * bracketFactor
            lock.curRight += (lock.right - lock.curRight) * bracketFactor
            lock.curBottom += (lock.bottom - lock.curBottom) * bracketFactor

            tl.style.transform = `translate3d(${lock.curLeft}px, ${lock.curTop}px, 0)`
            tr.style.transform = `translate3d(${lock.curRight}px, ${lock.curTop}px, 0)`
            bl.style.transform = `translate3d(${lock.curLeft}px, ${lock.curBottom}px, 0)`
            br.style.transform = `translate3d(${lock.curRight}px, ${lock.curBottom}px, 0)`
            tl.style.opacity = '1'
            tr.style.opacity = '1'
            bl.style.opacity = '1'
            br.style.opacity = '1'
          } else {
            if (!prefersReducedMotion && timestamp && lock.lastLostTime && performance.now() - lock.lastLostTime < 170) {
              lock.curLeft += (lock.left - lock.curLeft) * bracketFactor
              lock.curTop += (lock.top - lock.curTop) * bracketFactor
              lock.curRight += (lock.right - lock.curRight) * bracketFactor
              lock.curBottom += (lock.bottom - lock.curBottom) * bracketFactor

              tl.style.transform = `translate3d(${lock.curLeft}px, ${lock.curTop}px, 0)`
              tr.style.transform = `translate3d(${lock.curRight}px, ${lock.curTop}px, 0)`
              bl.style.transform = `translate3d(${lock.curLeft}px, ${lock.curBottom}px, 0)`
              br.style.transform = `translate3d(${lock.curRight}px, ${lock.curBottom}px, 0)`
            }
            tl.style.opacity = '0'
            tr.style.opacity = '0'
            bl.style.opacity = '0'
            br.style.opacity = '0'
          }
        }
      }

      rafId = window.requestAnimationFrame(tick)
    }

    eventTarget.addEventListener('pointermove', onPointerMove, { passive: true })
    eventTarget.addEventListener('pointerdown', onPointerDown, { passive: true })
    if (containerEl) {
      containerEl.addEventListener('pointerleave', onLeave)
    } else {
      document.documentElement.addEventListener('mouseleave', onLeave)
    }
    window.addEventListener('scroll', onScroll, { passive: true })

    rafId = window.requestAnimationFrame(tick)

    return () => {
      window.cancelAnimationFrame(rafId)
      if (pulseAnim) pulseAnim.cancel()
      if (hideCursor) {
        cursorTargetEl.style.cursor = prevCursor
      }
      motionQuery.removeEventListener('change', onMotionChange)
      eventTarget.removeEventListener('pointermove', onPointerMove)
      eventTarget.removeEventListener('pointerdown', onPointerDown)
      if (containerEl) {
        containerEl.removeEventListener('pointerleave', onLeave)
      } else {
        document.documentElement.removeEventListener('mouseleave', onLeave)
      }
      window.removeEventListener('scroll', onScroll)
    }
  }, [
    enabled,
    containerRef,
    targetEffect,
    targetSelector,
    thickness,
    opacity,
    smoothing,
    showCoordinates,
    gap,
    clickPulse,
    hideCursor,
  ])

  if (!enabled) return null

  const positionClass = containerRef ? 'absolute inset-0 overflow-hidden' : 'fixed inset-0'
  const isDashedOrDotted = lineStyle === 'dashed' || lineStyle === 'dotted'
  const lineOpacity = 0.34

  const horizontalStyle = isDashedOrDotted
    ? {
        height: 0,
        borderTopWidth: `${thickness}px`,
        borderTopStyle: lineStyle,
        borderTopColor: color,
        opacity: lineOpacity,
      }
    : {
        height: `${thickness}px`,
        backgroundColor: color,
        opacity: lineOpacity,
      }

  const verticalStyle = isDashedOrDotted
    ? {
        width: 0,
        borderLeftWidth: `${thickness}px`,
        borderLeftStyle: lineStyle,
        borderLeftColor: color,
        opacity: lineOpacity,
      }
    : {
        width: `${thickness}px`,
        backgroundColor: color,
        opacity: lineOpacity,
      }

  const fadeMask =
    fade > 0
      ? `linear-gradient(to right, transparent, black ${fade}px, black calc(100% - ${fade}px), transparent)`
      : undefined

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className={`${positionClass} pointer-events-none z-40 opacity-0 transition-opacity duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none`}
      style={{
        mixBlendMode: blendMode,
        maskImage: fadeMask,
        WebkitMaskImage: fadeMask,
      }}
    >
      {/* Horizontal drafting hairline(s) */}
      <div
        ref={lineLeftRef}
        className="absolute top-0 left-0 w-full will-change-transform"
        style={horizontalStyle}
      />
      {gap > 0 && (
        <div
          ref={lineRightRef}
          className="absolute top-0 left-0 w-full will-change-transform"
          style={horizontalStyle}
        />
      )}

      {/* Vertical drafting hairline(s) */}
      <div
        ref={lineTopRef}
        className="absolute top-0 left-0 h-full will-change-transform"
        style={verticalStyle}
      />
      {gap > 0 && (
        <div
          ref={lineBottomRef}
          className="absolute top-0 left-0 h-full will-change-transform"
          style={verticalStyle}
        />
      )}

      {/* Open-center pointer reticle */}
      <div
        ref={reticleRef}
        className="absolute top-0 left-0 w-4 h-4 will-change-transform"
      >
        <span
          className="absolute left-1/2 top-0 -translate-x-1/2 w-px h-1"
          style={{ backgroundColor: color }}
        />
        <span
          className="absolute left-1/2 bottom-0 -translate-x-1/2 w-px h-1"
          style={{ backgroundColor: color }}
        />
        <span
          className="absolute top-1/2 left-0 -translate-y-1/2 h-px w-1"
          style={{ backgroundColor: color }}
        />
        <span
          className="absolute top-1/2 right-0 -translate-y-1/2 h-px w-1"
          style={{ backgroundColor: color }}
        />
        <span
          ref={dotRef}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-chartreuse border border-ink-primary opacity-0 transition-opacity duration-150 motion-reduce:transition-none"
        />
      </div>

      {/* Click pulse ring */}
      {clickPulse && (
        <div
          ref={pulseRef}
          className="absolute top-0 left-0 w-7 h-7 border border-ink-primary bg-chartreuse/25 opacity-0 will-change-transform"
        />
      )}

      {/* Lock-on corner brackets for interactive elements */}
      <span
        ref={(el) => {
          bracketsRef.current.tl = el
        }}
        className="absolute top-0 left-0 w-2 h-2 border-t border-l opacity-0 will-change-transform transition-opacity duration-150 motion-reduce:transition-none"
        style={{ borderColor: color }}
      />
      <span
        ref={(el) => {
          bracketsRef.current.tr = el
        }}
        className="absolute top-0 left-0 w-2 h-2 border-t border-r opacity-0 will-change-transform transition-opacity duration-150 motion-reduce:transition-none"
        style={{ borderColor: color }}
      />
      <span
        ref={(el) => {
          bracketsRef.current.bl = el
        }}
        className="absolute top-0 left-0 w-2 h-2 border-b border-l opacity-0 will-change-transform transition-opacity duration-150 motion-reduce:transition-none"
        style={{ borderColor: color }}
      />
      <span
        ref={(el) => {
          bracketsRef.current.br = el
        }}
        className="absolute top-0 left-0 w-2 h-2 border-b border-r opacity-0 will-change-transform transition-opacity duration-150 motion-reduce:transition-none"
        style={{ borderColor: color }}
      />

      {/* Coordinate & dimension readout */}
      {showCoordinates && (
        <div
          ref={hudRef}
          className="absolute top-0 left-0 px-1.5 py-0.5 bg-paper border border-ink-primary font-mono text-[10px] leading-none text-ink-primary tabular-nums whitespace-nowrap will-change-transform"
        >
          <span ref={coordTextRef}>X 0000  Y 0000</span>
        </div>
      )}
    </div>
  )
}

export default Crosshair
