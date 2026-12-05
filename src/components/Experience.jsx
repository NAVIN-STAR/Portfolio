import { useState, useEffect, useRef } from 'react'
import { useSlidingHighlight, SlidingHighlightBackdrop } from './SlidingHighlight'
import MarkerHighlight from './MarkerHighlight'

const COMPARISON_ENTRIES = [
  {
    title: 'Hybrid RAG and document ingestion',
    highlight: '96% acc · 45 ms',
    description:
      'Asynchronous parser for PDF tables, DOCX and Markdown, with BM25 and dense retrieval and cross-encoder reranking.',
    stack: ['AsyncIO', 'SentenceTransformers', 'BM25', 'Cross-Encoder'],
    bars: [
      {
        label: 'Ingestion accuracy',
        before: 0.81,
        after: 0.96,
        from: 81,
        to: 96,
        format: (val) => `81% to ${Math.round(val)}%`,
        finalText: '81% to 96%',
      },
      {
        label: 'Retrieval precision',
        before: 0.71,
        after: 0.93,
        from: 71,
        to: 93,
        format: (val) => `71% to ${Math.round(val)}%`,
        finalText: '71% to 93%',
      },
      {
        label: 'Retrieval latency',
        before: 1,
        after: 0.36,
        from: 125,
        to: 45,
        format: (val) => `125 to ${Math.round(val)} ms`,
        finalText: '125 to 45 ms',
      },
    ],
  },
  {
    title: 'Context-aware RAG screening layer',
    highlight: '350 / 400 auto-resolved',
    description:
      'Retrieves similar past submissions and routes each one as definite duplicate, ambiguous or novel.',
    stack: ['Python', 'Hybrid RAG', 'Triage Routing'],
    figure: {
      from: 295,
      to: 350,
      format: (val) => `${Math.round(val)} of 400`,
      finalText: '350 of 400',
    },
    caption: 'test submissions auto-resolved, about 87.5% less manual review',
  },
  {
    title: 'High-throughput FastAPI service',
    highlight: '5,000+ req/day · <280 ms',
    description:
      'REST API on FastAPI, AsyncIO and ThreadPoolExecutor, shipped through automated CI/CD.',
    stack: ['FastAPI', 'AsyncIO', 'ThreadPoolExecutor', 'CI/CD'],
    figure: {
      from: 4250,
      to: 5000,
      format: (val) => `${Math.round(val).toLocaleString()}+`,
      finalText: '5,000+',
    },
    caption: 'daily requests, under 280 ms at p95',
  },
  {
    title: 'Hexagonal architecture refactor',
    highlight: '14 → 9 days onboarding',
    description:
      'Split 9 tightly coupled service layers into dependency-injected ports and adapters, so LLM and vector DB swaps touch nothing downstream.',
    stack: ['Hexagonal Architecture', 'Dependency Injection'],
    bars: [
      {
        label: 'Engineer onboarding',
        before: 1,
        after: 0.64,
        from: 14,
        to: 9,
        format: (val) => `14 to ${Math.round(val)} days`,
        finalText: '14 to 9 days',
      },
    ],
  },
  {
    title: 'Demand forecasting pipeline',
    highlight: 'R² 0.9632 fit',
    description:
      'Pandas and NumPy ETL over 11,000+ corporate records, feeding a Random Forest for multi-location forecasts.',
    stack: ['Pandas', 'NumPy', 'scikit-learn'],
    figure: {
      from: 0.82,
      to: 0.9632,
      format: (val) => `R² ${val.toFixed(4)}`,
      finalText: 'R² 0.9632',
    },
    caption: 'forecast fit on the deployed model',
  },
]

function getTenureText() {
  const now = new Date()
  const months = Math.max(0, (now.getFullYear() - 2024) * 12 + now.getMonth() - 8)
  const yrs = Math.floor(months / 12)
  const mos = months % 12
  return `Now, ${yrs} yr ${mos} mo`
}

function useRowAnimation(isIn, isActive, skipAnim, durationMs = 500) {
  const [progress, setProgress] = useState(0)
  const [barFilled, setBarFilled] = useState(false)
  const [triggerCount, setTriggerCount] = useState(0)
  const prevActiveRef = useRef(isActive)

  useEffect(() => {
    const becameActive = !prevActiveRef.current && isActive
    prevActiveRef.current = isActive

    if (becameActive && isIn && !skipAnim) {
      setTriggerCount((c) => c + 1)
    }
  }, [isActive, isIn, skipAnim])

  useEffect(() => {
    if (!isIn) return
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion || skipAnim) {
      setBarFilled(true)
      setProgress(1)
      return
    }

    setBarFilled(false)
    setProgress(0)

    let rafId = 0
    let start = null

    const step = (timestamp) => {
      if (start === null) {
        start = timestamp
        setBarFilled(true)
      }
      const elapsed = timestamp - start
      const t = Math.min(1, elapsed / durationMs)
      const eased = 1 - Math.pow(1 - t, 3)
      setProgress(eased)
      if (t < 1) {
        rafId = requestAnimationFrame(step)
      }
    }

    rafId = requestAnimationFrame(step)
    return () => cancelAnimationFrame(rafId)
  }, [isIn, triggerCount, skipAnim, durationMs])

  return { progress, barFilled }
}

const EntryBars = ({ bars, isIn, isActive, skipAnim }) => {
  const { progress, barFilled } = useRowAnimation(isIn, isActive, skipAnim, 520)

  return (
    <div>
      {bars.map((bar, barIdx) => {
        const currentValue = bar.from + (bar.to - bar.from) * progress
        const labelText = !isIn || progress >= 1 ? bar.finalText : bar.format(currentValue)

        return (
          <div
            key={bar.label}
            className={`grid grid-cols-[1fr_auto] gap-x-3 text-sm ${
              barIdx < bars.length - 1 ? 'mb-4' : ''
            }`}
          >
            <span className="font-semibold text-ink-primary">{bar.label}</span>
            <em className="not-italic font-mono text-xs text-ink-primary tabular-nums self-center">
              {labelText}
            </em>
            <div className="col-span-2 mt-1 space-y-1">
              <div className="h-2.5 bg-rule-subtle relative overflow-hidden">
                <div
                  className="absolute inset-0 bg-ink-muted origin-left transition-transform duration-[480ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
                  style={{
                    transform: isIn ? `scaleX(${bar.before})` : 'scaleX(0)',
                  }}
                />
              </div>
              <div className="h-2.5 bg-rule-subtle border border-ink-primary relative overflow-hidden">
                <div
                  className="absolute inset-0 bg-chartreuse origin-left transition-transform duration-[520ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
                  style={{
                    transform: barFilled ? `scaleX(${bar.after})` : 'scaleX(0)',
                  }}
                />
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

const EntryFigure = ({ figure, caption, isIn, isActive, skipAnim }) => {
  const { progress } = useRowAnimation(isIn, isActive, skipAnim, 480)
  const currentValue = figure.from + (figure.to - figure.from) * progress
  const displayText = !isIn || progress >= 1 ? figure.finalText : figure.format(currentValue)

  return (
    <div>
      <b className="block font-display text-[clamp(2rem,3.6vw,3rem)] font-black tracking-[-0.04em] leading-none text-ink-primary tabular-nums">
        {displayText}
      </b>
      <span className="block text-sm text-ink-muted mt-2 leading-relaxed">{caption}</span>
    </div>
  )
}

const Experience = () => {
  const [sidebarIn, setSidebarIn] = useState(false)
  const [visibleRows, setVisibleRows] = useState({})
  const [activeIndex, setActiveIndex] = useState(0)
  const [skipAnim, setSkipAnim] = useState(false)
  const [railProgress, setRailProgress] = useState(0)
  const [tenureText, setTenureText] = useState('Now')
  const sidebarRef = useRef(null)
  const entriesContainerRef = useRef(null)
  const rowRefs = useRef([])
  const lastPointerTypeRef = useRef('mouse')
  const scrollLockUntilRef = useRef(0)

  useEffect(() => {
    setTenureText(getTenureText())
  }, [])
  const selectorHighlight = useSlidingHighlight({ persistentIndex: activeIndex })
  const cardsHighlight = useSlidingHighlight()

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) {
      setSidebarIn(true)
      const all = {}
      COMPARISON_ENTRIES.forEach((_, idx) => {
        all[idx] = true
      })
      setVisibleRows(all)
    }

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          const kind = entry.target.dataset.observeKind
          if (kind === 'sidebar') {
            setSidebarIn(true)
            revealObserver.unobserve(entry.target)
          } else if (kind === 'row') {
            const idx = Number(entry.target.dataset.index)
            setVisibleRows((prev) => (prev[idx] ? prev : { ...prev, [idx]: true }))
            revealObserver.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.2 }
    )

    const focusObserver = new IntersectionObserver(
      (entries) => {
        if (Date.now() < scrollLockUntilRef.current) return
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          const idx = Number(entry.target.dataset.index)
          setSkipAnim(false)
          setActiveIndex((prev) => (prev !== idx ? idx : prev))
        })
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: 0 }
    )

    if (!prefersReducedMotion && sidebarRef.current) {
      revealObserver.observe(sidebarRef.current)
    }

    rowRefs.current.forEach((el) => {
      if (!el) return
      if (!prefersReducedMotion) revealObserver.observe(el)
      focusObserver.observe(el)
    })

    return () => {
      revealObserver.disconnect()
      focusObserver.disconnect()
    }
  }, [])

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) {
      setRailProgress(1)
      return
    }

    let ticking = false
    const updateRail = () => {
      const container = entriesContainerRef.current
      if (!container) return
      const rect = container.getBoundingClientRect()
      const focusY = window.innerHeight * 0.45
      const raw = rect.height > 0 ? (focusY - rect.top) / rect.height : 0
      setRailProgress(Math.min(1, Math.max(0, raw)))
    }

    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        updateRail()
        ticking = false
      })
    }

    updateRail()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', updateRail)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', updateRail)
    }
  }, [])

  const jumpToEntry = (idx) => {
    const isTouch = lastPointerTypeRef.current === 'touch'
    setSkipAnim(isTouch)
    setVisibleRows((prev) => (prev[idx] ? prev : { ...prev, [idx]: true }))
    setActiveIndex(idx)
    const target = rowRefs.current[idx]
    if (!target) return
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    scrollLockUntilRef.current = prefersReducedMotion || isTouch ? 0 : Date.now() + 650
    target.scrollIntoView({
      behavior: prefersReducedMotion || isTouch ? 'auto' : 'smooth',
      block: 'center',
    })
  }

  const activeEntry = COMPARISON_ENTRIES[activeIndex]

  return (
    <section id="experience" className="bg-paper border-t border-ink-primary">
      <div className="ledger-container py-16 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-start">
          {/* Sticky Left Column: Role, Tenure & Active Ledger Readout */}
          <aside
            ref={sidebarRef}
            data-observe-kind="sidebar"
            className="lg:col-span-4 min-w-0 lg:sticky lg:top-20"
          >
            <h2 className="font-display font-black text-[clamp(2.25rem,3.6vw,3.35rem)] tracking-[-0.045em] leading-[0.95] text-ink-primary mb-7">
              Experience.
            </h2>

            <p className="font-display text-[22px] font-extrabold tracking-[-0.02em] text-ink-primary leading-tight">
              Carelon Global Solutions
            </p>
            <p className="font-sans text-[17px] text-ink-primary mt-0.5">
              Associate Software Engineer, AI/ML
            </p>
            <p className="font-sans text-[15px] text-ink-muted mt-0.5">
              Bangalore, India. Full-time.
            </p>

            {/* Tenure Timeline Bar */}
            <div className="mt-7 mb-2">
              <div className="relative flex items-center h-3">
                <div className="h-2.5 flex-1 bg-rule-subtle relative overflow-hidden">
                  <div
                    className="absolute inset-0 bg-ink-primary origin-left transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
                    style={{ transform: sidebarIn ? 'scaleX(1)' : 'scaleX(0)' }}
                  />
                </div>
                <span
                  className={`w-2.5 h-2.5 border border-ink-primary bg-chartreuse shrink-0 transition-opacity duration-300 motion-reduce:transition-none ${
                    sidebarIn ? 'opacity-100' : 'opacity-0'
                  }`}
                  aria-hidden="true"
                />
              </div>
              <div className="flex items-center justify-between text-sm font-semibold mt-2 tabular-nums">
                <span className="text-ink-primary">Sep 2024</span>
                <MarkerHighlight
                  active={sidebarIn}
                  delayMs={320}
                  className="font-mono text-xs uppercase tracking-wider text-ink-primary"
                >
                  {tenureText}
                </MarkerHighlight>
              </div>
            </div>

            {/* Before / After Legend */}
            <p className="text-[13px] text-ink-muted mt-5 flex items-center gap-4">
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block w-[18px] h-2 bg-ink-muted" aria-hidden="true" />
                <span>Before</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span
                  className="inline-block w-[18px] h-2 bg-chartreuse border border-ink-primary"
                  aria-hidden="true"
                />
                <span>After</span>
              </span>
            </p>

            {/* Scroll-Coupled Active Entry Telemetry */}
            <div className="mt-5 border border-ink-primary bg-paper-elevated p-3.5">
              <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-ink-muted mb-2">
                <span>Active Entry</span>
                <span className="tabular-nums text-ink-primary font-semibold">
                  0{activeIndex + 1} / 0{COMPARISON_ENTRIES.length}
                </span>
              </div>

              <div key={activeIndex} className="entry-fade">
                <p className="font-sans text-sm font-semibold text-ink-primary leading-snug truncate">
                  {activeEntry.title}
                </p>
              </div>

              <div className="mt-2">
                <MarkerHighlight
                  key={`hl-${activeIndex}`}
                  animateOnMount
                  className="font-mono text-xs font-semibold tabular-nums text-ink-primary"
                >
                  {activeEntry.highlight}
                </MarkerHighlight>
              </div>

              <div
                className="relative mt-3 grid grid-cols-5 divide-x divide-rule border border-ink-primary bg-paper"
                aria-label="Jump to experience entry"
                {...selectorHighlight.getContainerProps()}
              >
                <SlidingHighlightBackdrop
                  activeIndex={selectorHighlight.activeIndex}
                  rect={selectorHighlight.rect}
                  shouldGlide={selectorHighlight.shouldGlide}
                  highlightClassName="bg-chartreuse/55"
                />

                {COMPARISON_ENTRIES.map((item, idx) => {
                  const itemProps = selectorHighlight.getItemProps(idx)
                  const isSelected = activeIndex === idx
                  return (
                    <button
                      key={item.title}
                      type="button"
                      ref={itemProps.ref}
                      onPointerDown={(e) => {
                        lastPointerTypeRef.current = e.pointerType
                      }}
                      onPointerEnter={itemProps.onPointerEnter}
                      onClick={() => jumpToEntry(idx)}
                      aria-label={`Jump to ${item.title}`}
                      aria-pressed={isSelected}
                      className={`relative z-10 h-7 font-mono text-[11px] tabular-nums bg-transparent transition-colors duration-200 focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ink-primary ${
                        isSelected
                          ? 'text-ink-primary font-bold underline decoration-2 underline-offset-4'
                          : 'text-ink-muted hover:text-ink-primary'
                      }`}
                    >
                      0{idx + 1}
                    </button>
                  )
                })}
              </div>
            </div>
          </aside>

          {/* Right Column: Entries */}
          <div
            ref={entriesContainerRef}
            className="relative lg:col-span-8 min-w-0"
            {...cardsHighlight.getContainerProps()}
          >
            {/* Scroll-coupled vertical ledger rail */}
            <div
              aria-hidden="true"
              className="pointer-events-none hidden lg:block absolute -left-3 top-0 bottom-0 w-[2px] bg-rule-subtle"
            >
              <div
                className="w-full h-full bg-ink-primary origin-top"
                style={{ transform: `scaleY(${railProgress})` }}
              />
              <span
                className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-chartreuse border border-ink-primary block"
                style={{ top: `${railProgress * 100}%` }}
              />
            </div>

            <SlidingHighlightBackdrop
              activeIndex={cardsHighlight.activeIndex}
              rect={cardsHighlight.rect}
              shouldGlide={cardsHighlight.shouldGlide}
            />

            {COMPARISON_ENTRIES.map((entry, idx) => {
              const isIn = Boolean(visibleRows[idx])
              const isActive = activeIndex === idx
              const cardItemProps = cardsHighlight.getItemProps(idx)
              return (
                <article
                  key={entry.title}
                  ref={(el) => {
                    rowRefs.current[idx] = el
                    cardItemProps.ref(el)
                  }}
                  onPointerEnter={cardItemProps.onPointerEnter}
                  data-observe-kind="row"
                  data-index={idx}
                  className={`relative z-10 grid grid-cols-1 md:grid-cols-2 gap-6 py-7 pl-4 pr-3 border-t border-ink-primary border-l-4 transition-[background-color,border-color] duration-[360ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                    isActive
                      ? 'border-l-chartreuse bg-paper-elevated/35'
                      : 'border-l-transparent bg-transparent'
                  }`}
                >
                  <div>
                    <h3 className="font-display text-[22px] font-extrabold tracking-[-0.02em] leading-[1.15] text-ink-primary mb-2">
                      {entry.title}
                    </h3>
                    <p className="font-sans text-[15px] text-ink-muted leading-relaxed">
                      {entry.description}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {entry.stack.map((tech) => (
                        <span
                          key={tech}
                          className={`inline-flex items-center px-2 py-0.5 font-mono text-[11px] border transition-colors duration-200 ${
                            isActive
                              ? 'border-ink-primary bg-paper text-ink-primary'
                              : 'border-rule bg-paper-elevated text-ink-muted'
                          }`}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    {entry.bars ? (
                      <EntryBars
                        bars={entry.bars}
                        isIn={isIn}
                        isActive={isActive}
                        skipAnim={skipAnim}
                      />
                    ) : (
                      <EntryFigure
                        figure={entry.figure}
                        caption={entry.caption}
                        isIn={isIn}
                        isActive={isActive}
                        skipAnim={skipAnim}
                      />
                    )}
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Experience
