import { useState, useEffect, useRef } from 'react'
import { useSlidingHighlight, SlidingHighlightBackdrop } from './SlidingHighlight'
import MarkerHighlight from './MarkerHighlight'
import RevealHeading from './RevealHeading'

const STAGE_DEFS = [
  {
    key: 'embed',
    name: 'Embed query',
    detail: 'Encodes query string into a normalized dense vector',
  },
  {
    key: 'bm25',
    name: 'BM25 sparse search',
    detail: 'Scores exact keywords, flags & IDs via inverted index',
  },
  {
    key: 'dense',
    name: 'Dense search',
    detail: 'Retrieves top semantic neighbors via cosine similarity',
  },
  {
    key: 'fuse',
    name: 'RRF rank fusion',
    detail: 'Merges sparse + dense lists via 1 / (k + rank), k=60',
  },
  {
    key: 'rerank',
    name: 'Cross-encoder rerank',
    detail: 'Jointly scores (query, chunk) pairs to select top-5',
  },
]

function buildModeStages(timings) {
  const total = Object.values(timings).reduce((sum, ms) => sum + ms, 0) || 1
  let offset = 0
  return STAGE_DEFS.map((stage) => {
    const ms = timings[stage.key] || 0
    const offsetPct = (offset / total) * 100
    const widthPct = (ms / total) * 100
    offset += ms
    return {
      ...stage,
      ms,
      skipped: ms === 0,
      offsetPct,
      widthPct,
    }
  })
}

const RAG_MODES = [
  {
    id: 'hybrid',
    label: 'Hybrid + Rerank',
    query:
      'query  "How do async workers handle timeout retries?"\npipeline  BM25(50) + Dense(50) -> RRF -> Rerank -> top_5',
    totalMs: 45,
    outcome: 'Precision ~93% · lexical + semantic',
    stages: buildModeStages({ embed: 7, bm25: 6, dense: 11, fuse: 4, rerank: 17 }),
  },
  {
    id: 'dense',
    label: 'Dense only',
    query:
      'query  "How do async workers handle timeout retries?"\npipeline  Embed -> Cosine Vector Search -> top_5',
    totalMs: 20,
    outcome: 'Precision ~78% · misses exact IDs',
    stages: buildModeStages({ embed: 8, bm25: 0, dense: 12, fuse: 0, rerank: 0 }),
  },
  {
    id: 'bm25',
    label: 'BM25 only',
    query:
      'query  "How do async workers handle timeout retries?"\npipeline  Tokenize -> Inverted Index BM25 -> top_5',
    totalMs: 9,
    outcome: 'Precision ~64% · misses synonyms',
    stages: buildModeStages({ embed: 0, bm25: 9, dense: 0, fuse: 0, rerank: 0 }),
  },
]

const LETTERS = ['N', 'A', 'B', 'I', 'N']

const Hero = () => {
  const [activeModeId, setActiveModeId] = useState(RAG_MODES[0].id)
  const [typedQuery, setTypedQuery] = useState(RAG_MODES[0].query)
  const [isTyping, setIsTyping] = useState(false)
  const [filledCount, setFilledCount] = useState(RAG_MODES[0].stages.length)
  const [activeStageKey, setActiveStageKey] = useState('rerank')
  const [totalMs, setTotalMs] = useState(RAG_MODES[0].totalMs)
  const [traceDone, setTraceDone] = useState(true)
  const runIdRef = useRef(0)

  const activeModeIdx = Math.max(
    0,
    RAG_MODES.findIndex((mode) => mode.id === activeModeId)
  )
  const activeMode = RAG_MODES[activeModeIdx]
  const modeTabsHighlight = useSlidingHighlight({ persistentIndex: activeModeIdx })

  const runTrace = (mode = activeMode) => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const id = ++runIdRef.current

    const lastActiveStage = [...mode.stages].reverse().find((s) => !s.skipped)

    if (prefersReducedMotion) {
      setTypedQuery(mode.query)
      setIsTyping(false)
      setFilledCount(mode.stages.length)
      setActiveStageKey(lastActiveStage ? lastActiveStage.key : null)
      setTotalMs(mode.totalMs)
      setTraceDone(true)
      return
    }

    const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

    setTypedQuery('')
    setIsTyping(true)
    setFilledCount(0)
    setActiveStageKey(null)
    setTotalMs(0)
    setTraceDone(false)

    ;(async () => {
      for (let i = 1; i <= mode.query.length; i++) {
        if (runIdRef.current !== id) return
        setTypedQuery(mode.query.slice(0, i))
        await sleep(12)
      }

      if (runIdRef.current !== id) return
      setIsTyping(false)
      await sleep(200)

      let acc = 0
      for (let s = 0; s < mode.stages.length; s++) {
        if (runIdRef.current !== id) return
        const stage = mode.stages[s]
        setFilledCount(s + 1)

        if (stage.skipped) {
          await sleep(60)
          continue
        }

        setActiveStageKey(stage.key)
        for (let k = 1; k <= stage.ms; k++) {
          await sleep(36)
          if (runIdRef.current !== id) return
          setTotalMs(acc + k)
        }
        acc += stage.ms
      }

      if (runIdRef.current === id) {
        setTraceDone(true)
      }
    })()
  }

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const timer = setTimeout(() => runTrace(RAG_MODES[0]), prefersReducedMotion ? 0 : 250)
    return () => {
      runIdRef.current++
      clearTimeout(timer)
    }
  }, [])

  const handleSelectMode = (mode) => {
    setActiveModeId(mode.id)
    runTrace(mode)
  }

  const inspectedStage =
    activeMode.stages.find((stage) => stage.key === activeStageKey) ||
    activeMode.stages.find((stage) => !stage.skipped)

  return (
    <section id="hero" className="pt-12 bg-paper">
      <div className="ledger-container pt-4 sm:pt-5">
        {/* Letter-animated Edge-to-Edge Masthead */}
        <h1
          aria-label="Nabin"
          className="font-display font-black uppercase text-ink-primary text-[clamp(4.6rem,24vw,19.5rem)] leading-[0.8] tracking-[-0.06em] flex justify-center sm:justify-start overflow-hidden pb-[0.06em] sm:-ml-[0.03em] select-none"
        >
          {LETTERS.map((ch, idx) => (
            <span
              key={ch + idx}
              className="mark-letter sm:last:tracking-[-0.06em] last:tracking-normal"
              style={{ '--i': idx }}
            >
              {ch}
            </span>
          ))}
        </h1>

        {/* 12-Column Split Below Masthead */}
        <div className="mt-5 sm:mt-6 pb-10 sm:pb-12 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start border-b border-ink-primary">
          {/* Left 6 Columns: Statement & Bio */}
          <div className="lg:col-span-6">
            <h2 className="font-display font-extrabold text-[clamp(2.1rem,4.4vw,3.6rem)] tracking-[-0.035em] leading-[1.02] text-ink-primary mb-5">
              <RevealHeading immediate delayMs={220}>
                Building AI systems that work beyond the demo.
              </RevealHeading>
            </h2>

            <p className="font-sans text-base sm:text-[17px] text-ink-secondary leading-relaxed max-w-[34em]">
              I&apos;m <strong className="font-semibold text-ink-primary">Nabin Acharya</strong>, an AI/ML and Python backend engineer at Carelon Global Solutions in Bangalore, IN. I build production RAG pipelines, hybrid retrieval engines and LangGraph agent workflows on FastAPI services.
            </p>
          </div>

          {/* Right 6 Columns: Live RAG Internals */}
          <div className="lg:col-span-6 portfolio-card-sm overflow-hidden font-mono text-xs leading-[1.45]">
            <div className="px-3 py-1.5 border-b border-ink-primary flex items-center justify-between gap-2 font-sans font-semibold text-xs text-ink-primary">
              <span className="inline-flex items-center gap-2">
                <span className="w-2 h-2 bg-chartreuse border border-ink-primary inline-block" aria-hidden="true" />
                <span>Live RAG internals</span>
              </span>
              <button
                type="button"
                onClick={() => runTrace(activeMode)}
                className="font-sans font-semibold text-[11px] border border-ink-primary bg-paper text-ink-primary px-2 py-0.5 hover:bg-chartreuse transition-colors duration-150 focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink-primary"
              >
                Replay
              </button>
            </div>

            {/* Retrieval Mode Tabs */}
            <div
              role="group"
              aria-label="RAG retrieval modes"
              {...modeTabsHighlight.getContainerProps()}
              className="relative grid grid-cols-3 divide-x divide-rule border-b border-ink-primary bg-paper text-[11px]"
            >
              <SlidingHighlightBackdrop
                activeIndex={modeTabsHighlight.activeIndex}
                rect={modeTabsHighlight.rect}
                shouldGlide={modeTabsHighlight.shouldGlide}
                highlightClassName="bg-chartreuse"
              />

              {RAG_MODES.map((mode, idx) => {
                const isSelected = mode.id === activeModeId
                const isHighlighted = modeTabsHighlight.activeIndex === idx
                const itemProps = modeTabsHighlight.getItemProps(idx)
                return (
                  <button
                    key={mode.id}
                    type="button"
                    ref={itemProps.ref}
                    onPointerEnter={itemProps.onPointerEnter}
                    onClick={() => handleSelectMode(mode)}
                    aria-pressed={isSelected}
                    className={`relative z-10 px-2.5 py-1.5 text-left bg-transparent transition-colors duration-300 motion-reduce:transition-none flex items-center justify-between gap-1 focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ink-primary ${
                      isSelected
                        ? 'text-ink-primary font-semibold'
                        : isHighlighted
                          ? 'text-ink-primary'
                          : 'text-ink-muted hover:text-ink-primary'
                    }`}
                  >
                    <span className="truncate font-sans">{mode.label}</span>
                    <span className="tabular-nums shrink-0">{mode.totalMs}ms</span>
                  </button>
                )
              })}
            </div>

            <div
              className="px-3 py-2 min-h-[3.25em] whitespace-pre-wrap border-b border-rule text-ink-primary"
              aria-live="off"
            >
              {typedQuery}
              {isTyping && (
                <span
                  className="inline-block w-[6px] h-[1em] bg-ink-primary align-[-2px] ml-0.5 animate-pulse motion-reduce:hidden"
                  aria-hidden="true"
                />
              )}
            </div>

            {/* Pipeline Stage Timeline */}
            <div className="py-0.5">
              {activeMode.stages.map((stage, idx) => {
                const isFilled = idx < filledCount
                const isCurrentStage = activeStageKey === stage.key && !stage.skipped
                return (
                  <button
                    key={`${activeMode.id}-${stage.key}`}
                    type="button"
                    disabled={stage.skipped}
                    onClick={() => !stage.skipped && setActiveStageKey(stage.key)}
                    className={`w-full text-left grid grid-cols-[140px_1fr_44px] sm:grid-cols-[164px_1fr_48px] gap-2 px-3 py-1 items-center transition-colors duration-150 focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ink-primary ${
                      stage.skipped
                        ? 'opacity-40 cursor-default'
                        : isCurrentStage
                          ? 'bg-paper/70 cursor-pointer'
                          : 'hover:bg-paper/50 cursor-pointer'
                    }`}
                  >
                    <span className="text-ink-primary whitespace-nowrap flex items-center gap-1.5">
                      <span
                        className={`w-1.5 h-1.5 inline-block shrink-0 ${
                          isCurrentStage ? 'bg-chartreuse border border-ink-primary' : 'bg-transparent'
                        }`}
                        aria-hidden="true"
                      />
                      <span>{stage.name}</span>
                    </span>
                    <span className="h-2.5 bg-paper border border-rule relative block">
                      {!stage.skipped && (
                        <span
                          className="absolute top-[1px] bottom-[1px] bg-ink-primary trace-bar block"
                          style={{
                            left: `${stage.offsetPct}%`,
                            width: `${stage.widthPct}%`,
                            transform: isFilled ? 'scaleX(1)' : 'scaleX(0)',
                            transitionDuration: `${stage.ms * 45}ms`,
                          }}
                        />
                      )}
                    </span>
                    <em className="not-italic text-right text-ink-muted tabular-nums">
                      {stage.skipped ? 'skip' : `${stage.ms} ms`}
                    </em>
                  </button>
                )
              })}
            </div>

            {/* Active Stage Internals Readout */}
            <div className="px-3 py-1.5 border-t border-rule bg-paper text-[11px] text-ink-secondary flex items-center justify-between gap-2">
              <span className="truncate">
                <strong className="font-semibold text-ink-primary">{inspectedStage?.name}:</strong>{' '}
                {inspectedStage?.detail}
              </span>
            </div>

            <div className="flex flex-wrap items-baseline gap-3 px-3 py-2 border-t border-ink-primary font-sans">
              <span className="text-xs text-ink-primary">Total</span>
              <MarkerHighlight active={traceDone}>
                <b className="text-[26px] font-black tracking-[-0.03em] tabular-nums leading-none text-ink-primary">
                  {totalMs} ms
                </b>
              </MarkerHighlight>
              <span className="text-ink-muted ml-auto font-mono text-[11px] tabular-nums">
                {activeMode.outcome}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
