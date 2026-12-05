import { useState, useEffect, useRef } from 'react'
import { useSlidingHighlight, SlidingHighlightBackdrop } from './SlidingHighlight'
import RevealHeading from './RevealHeading'

const DEBATE_TOPICS = [
  {
    id: 'microservices',
    label: 'Microservices',
    prompt: 'Should a three-person startup begin with microservices?',
    script: [
      {
        node: 'optimist',
        round: 1,
        text: 'Microservices give each team independent deploys and scaling from day one, so we ship faster as we grow.',
      },
      {
        node: 'critic',
        round: 1,
        text: 'Premature. Three engineers would carry network hops, tracing and deploy overhead for scale they do not have yet.',
      },
      {
        node: 'judge',
        round: 1,
        text: 'Cost concern holds, boundary argument holds. Not yet aligned.',
        score: 0.61,
      },
      {
        node: 'optimist',
        round: 2,
        text: 'Fair. Start as a modular monolith with hard module boundaries, and split a service out when load demands it.',
      },
      {
        node: 'critic',
        round: 2,
        text: 'Agreed on that path. The open gap is a concrete trigger for the first split, like a team size or a scaling limit.',
      },
      {
        node: 'judge',
        round: 2,
        text: 'Both sides converge: boundaries first, split on a measured trigger.',
        score: 0.88,
      },
    ],
  },
  {
    id: 'hybrid-rag',
    label: 'Hybrid RAG vs Fine-tune',
    prompt: 'Should policy QA start with fine-tuning instead of hybrid RAG?',
    script: [
      {
        node: 'optimist',
        round: 1,
        text: 'Fine-tuning bakes domain terminology into model weights, cutting prompt length on recurring policy queries.',
      },
      {
        node: 'critic',
        round: 1,
        text: 'Weights go stale whenever a policy changes, and retraining cannot attach verifiable source chunk citations.',
      },
      {
        node: 'judge',
        round: 1,
        text: 'Weight fluency helps tone, but freshness and citations remain unaddressed.',
        score: 0.58,
      },
      {
        node: 'optimist',
        round: 2,
        text: 'Fair. Keep facts in BM25 + dense retrieval with cross-encoder reranking, and reserve tuning for output format.',
      },
      {
        node: 'critic',
        round: 2,
        text: 'Agreed. Ground dynamic knowledge in the retrieval index and only tune behavior once recall plateaus.',
      },
      {
        node: 'judge',
        round: 2,
        text: 'Converged: retrieve changing knowledge, tune only stable behavior.',
        score: 0.91,
      },
    ],
  },
  {
    id: 'async-fastapi',
    label: 'AsyncIO vs Workers',
    prompt: 'Can AsyncIO alone handle heavy PDF parsing inside FastAPI?',
    script: [
      {
        node: 'optimist',
        round: 1,
        text: 'Single-process AsyncIO handles thousands of concurrent LLM network waits with near-zero thread overhead.',
      },
      {
        node: 'critic',
        round: 1,
        text: 'CPU-bound PDF layout parsing blocks the event loop, stalling health checks and SSE streams for every user.',
      },
      {
        node: 'judge',
        round: 1,
        text: 'Workload split holds: I/O waits benefit, CPU parsing blocks.',
        score: 0.64,
      },
      {
        node: 'optimist',
        round: 2,
        text: 'Right. Keep token streaming on the event loop and offload CPU parsing to a bounded ThreadPoolExecutor or worker.',
      },
      {
        node: 'critic',
        round: 2,
        text: 'Agreed. Isolating heavy parsing keeps p95 API latency predictable under bursty document uploads.',
      },
      {
        node: 'judge',
        round: 2,
        text: 'Converged: async event loop for I/O, bounded pools for CPU work.',
        score: 0.87,
      },
    ],
  },
]

const NEXT_EDGE = {
  optimist: 'critic',
  critic: 'judge',
}

const NODE_META = [
  { id: 'optimist', name: 'Optimist', subtitle: 'Argues for' },
  { id: 'critic', name: 'Critic', subtitle: 'Argues against' },
  { id: 'judge', name: 'Judge', subtitle: 'Scores and decides' },
]

const SPECS = [
  {
    title: 'Hexagonal core',
    detail: 'Debate rules stay separate from LLM providers through shared ports.',
  },
  {
    title: 'Ollama or Groq',
    detail: 'Swap local and cloud models at runtime with no code changes.',
  },
  {
    title: 'SSE streaming',
    detail: 'Token-level streaming, first token under 100 ms.',
  },
  {
    title: 'Deterministic CI',
    detail: 'Mock adapters make every GitHub Actions run repeatable.',
  },
]

const IDLE_STATE = {
  node: 'start',
  round: 0,
  consensus_score: 0,
  decision: 'IDLE',
  next_edge: 'optimist',
}

function getCompletedMessages(script) {
  return script.reduce(
    (acc, step) => {
      acc[step.node].push({ round: step.round, text: step.text })
      return acc
    },
    { optimist: [], critic: [], judge: [] }
  )
}

function getNodeSnapshot(topic, nodeId) {
  const judgeScores = topic.script
    .filter((step) => step.node === 'judge' && step.score !== undefined)
    .map((step) => step.score)
  const round1Score = judgeScores[0] ?? 0.6
  const finalScore = judgeScores[judgeScores.length - 1] ?? 0.88

  if (nodeId === 'optimist') {
    return {
      score: round1Score,
      state: {
        node: 'optimist',
        round: 2,
        consensus_score: round1Score,
        decision: 'CONTINUE',
        next_edge: 'critic',
      },
    }
  }
  if (nodeId === 'critic') {
    return {
      score: round1Score,
      state: {
        node: 'critic',
        round: 2,
        consensus_score: round1Score,
        decision: 'CONTINUE',
        next_edge: 'judge',
      },
    }
  }
  return {
    score: finalScore,
    state: {
      node: 'judge',
      round: 2,
      consensus_score: finalScore,
      decision: 'TERMINATE_CONSENSUS',
      next_edge: '__end__',
    },
  }
}

const INITIAL_TOPIC = DEBATE_TOPICS[0]
const INITIAL_SNAPSHOT = getNodeSnapshot(INITIAL_TOPIC, 'judge')

const Projects = () => {
  const [activeTopicId, setActiveTopicId] = useState(INITIAL_TOPIC.id)
  const [messages, setMessages] = useState(() => getCompletedMessages(INITIAL_TOPIC.script))
  const [activeNode, setActiveNode] = useState('judge')
  const [streamingTarget, setStreamingTarget] = useState(null)
  const [round, setRound] = useState(2)
  const [score, setScore] = useState(INITIAL_SNAPSHOT.score)
  const [graphState, setGraphState] = useState(INITIAL_SNAPSHOT.state)
  const [isRunning, setIsRunning] = useState(false)
  const [hasPlayedOnce, setHasPlayedOnce] = useState(true)

  const debateIdRef = useRef(0)
  const agentsRef = useRef(null)
  const autoPlayedRef = useRef(false)
  const agentHighlight = useSlidingHighlight()
  const specsHighlight = useSlidingHighlight()

  const activeTopicIdx = Math.max(
    0,
    DEBATE_TOPICS.findIndex((topic) => topic.id === activeTopicId)
  )
  const activeTopic = DEBATE_TOPICS[activeTopicIdx]
  const topicTabsHighlight = useSlidingHighlight({ persistentIndex: activeTopicIdx })

  const runDebate = (topic = activeTopic) => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const id = ++debateIdRef.current

    if (prefersReducedMotion) {
      const snapshot = getNodeSnapshot(topic, 'judge')
      setMessages(getCompletedMessages(topic.script))
      setActiveNode('judge')
      setStreamingTarget(null)
      setRound(2)
      setScore(snapshot.score)
      setGraphState(snapshot.state)
      setIsRunning(false)
      setHasPlayedOnce(true)
      return
    }

    const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

    setMessages({ optimist: [], critic: [], judge: [] })
    setActiveNode(null)
    setStreamingTarget(null)
    setRound(0)
    setScore(0)
    setGraphState(IDLE_STATE)
    setIsRunning(true)

    ;(async () => {
      let latestScore = 0

      for (const step of topic.script) {
        if (debateIdRef.current !== id) return

        setActiveNode(step.node)
        setRound(step.round)
        setGraphState({
          node: step.node,
          round: step.round,
          consensus_score: latestScore,
          decision: 'CONTINUE',
          next_edge: NEXT_EDGE[step.node] || '…',
        })

        setMessages((prev) => ({
          ...prev,
          [step.node]: [...prev[step.node], { round: step.round, text: '' }],
        }))
        setStreamingTarget({ node: step.node, round: step.round })

        const tokens = step.text.match(/\S+\s*/g) || []
        let accumulated = ''
        for (const token of tokens) {
          if (debateIdRef.current !== id) return
          accumulated += token
          setMessages((prev) => {
            const list = [...prev[step.node]]
            list[list.length - 1] = { round: step.round, text: accumulated }
            return { ...prev, [step.node]: list }
          })
          await sleep(30)
        }

        if (debateIdRef.current !== id) return
        setStreamingTarget(null)

        if (step.score !== undefined) {
          latestScore = step.score
          setScore(step.score)
          const done = step.score >= 0.85
          setGraphState({
            node: step.node,
            round: step.round,
            consensus_score: step.score,
            decision: done ? 'TERMINATE_CONSENSUS' : 'CONTINUE',
            next_edge: done ? '__end__' : 'optimist',
          })
        }

        await sleep(step.score !== undefined ? 220 : 120)
      }

      if (debateIdRef.current === id) {
        setIsRunning(false)
        setHasPlayedOnce(true)
      }
    })()
  }

  useEffect(() => {
    const el = agentsRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !autoPlayedRef.current) {
            autoPlayedRef.current = true
            runDebate(DEBATE_TOPICS[0])
            observer.disconnect()
          }
        })
      },
      { threshold: 0.35 }
    )

    observer.observe(el)
    return () => {
      debateIdRef.current++
      observer.disconnect()
    }
  }, [])

  const handleSelectTopic = (topic) => {
    autoPlayedRef.current = true
    setActiveTopicId(topic.id)
    runDebate(topic)
  }

  const inspectNode = (nodeId) => {
    autoPlayedRef.current = true
    debateIdRef.current++
    setIsRunning(false)
    setStreamingTarget(null)
    setHasPlayedOnce(true)
    setMessages(getCompletedMessages(activeTopic.script))
    const snapshot = getNodeSnapshot(activeTopic, nodeId)
    setActiveNode(nodeId)
    setRound(2)
    setScore(snapshot.score)
    setGraphState(snapshot.state)
  }

  const consensusReached = score >= 0.85

  return (
    <section id="projects" className="bg-paper border-t border-ink-primary">
      <div className="ledger-container py-16 sm:py-20">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-12">
          <h2 className="lg:col-span-8 font-display font-black text-[clamp(2.4rem,6vw,5rem)] tracking-[-0.045em] leading-[0.95] text-ink-primary">
            <RevealHeading>My multi-agent debate system.</RevealHeading>
          </h2>
          <p className="lg:col-span-4 font-sans text-[15px] text-ink-muted leading-relaxed">
            An independent open-source project, live in production at debate.nabinlabs.in.
          </p>
        </div>

        {/* Browser Window Frame */}
        <div className="border border-ink-primary bg-paper">
          {/* Window Title Bar */}
          <div className="flex flex-wrap items-center gap-3 px-3.5 py-2.5 border-b border-ink-primary bg-paper-elevated">
            <span className="hidden md:flex items-center gap-1.5" aria-hidden="true">
              <i className="w-2.5 h-2.5 border border-ink-primary rounded-full block" />
              <i className="w-2.5 h-2.5 border border-ink-primary rounded-full block" />
              <i className="w-2.5 h-2.5 border border-ink-primary rounded-full block" />
            </span>

            <span className="flex-1 min-w-0 font-mono text-[13px] border border-ink-primary bg-paper px-2.5 py-1 flex items-center gap-2 whitespace-nowrap overflow-hidden text-ellipsis">
              <span
                className="w-2.5 h-2.5 rounded-full bg-chartreuse border border-ink-primary shrink-0 animate-pulse motion-reduce:animate-none"
                aria-hidden="true"
              />
              <span className="truncate">debate.nabinlabs.in</span>
            </span>

            <a
              href="https://debate.nabinlabs.in"
              target="_blank"
              rel="noopener noreferrer"
              className="font-sans font-semibold text-[13px] border border-ink-primary px-2.5 py-1 bg-paper text-ink-primary hover:bg-chartreuse transition-colors duration-150 no-underline"
            >
              Open live
            </a>
            <a
              href="https://github.com/navin-star/Multi_Agent_Debate"
              target="_blank"
              rel="noopener noreferrer"
              className="font-sans font-semibold text-[13px] border border-ink-primary px-2.5 py-1 bg-paper text-ink-primary hover:bg-chartreuse transition-colors duration-150 no-underline"
            >
              Source
            </a>
          </div>

          {/* Topic Switcher Bar */}
          <div
            role="group"
            aria-label="Debate topics"
            {...topicTabsHighlight.getContainerProps()}
            className="relative grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-rule border-b border-ink-primary bg-paper text-xs"
          >
            <SlidingHighlightBackdrop
              activeIndex={topicTabsHighlight.activeIndex}
              rect={topicTabsHighlight.rect}
              shouldGlide={topicTabsHighlight.shouldGlide}
              highlightClassName="bg-chartreuse"
            />

            {DEBATE_TOPICS.map((topic, idx) => {
              const isSelected = topic.id === activeTopicId
              const isHighlighted = topicTabsHighlight.activeIndex === idx
              const itemProps = topicTabsHighlight.getItemProps(idx)
              return (
                <button
                  key={topic.id}
                  type="button"
                  ref={itemProps.ref}
                  onPointerEnter={itemProps.onPointerEnter}
                  onClick={() => handleSelectTopic(topic)}
                  aria-pressed={isSelected}
                  className={`relative z-10 px-3.5 py-2 text-left bg-transparent transition-colors duration-300 motion-reduce:transition-none flex items-center justify-between gap-2 focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ink-primary ${
                    isSelected
                      ? 'text-ink-primary font-semibold'
                      : isHighlighted
                        ? 'text-ink-primary'
                        : 'text-ink-muted hover:text-ink-primary'
                  }`}
                >
                  <span className="font-sans truncate">{topic.label}</span>
                  <span className="font-mono text-[11px] tabular-nums shrink-0">0{idx + 1}</span>
                </button>
              )
            })}
          </div>

          {/* Window Content */}
          <div className="p-5">
            {/* Prompt & Run Trigger */}
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <q className="font-sans text-lg sm:text-xl font-semibold text-ink-primary mr-auto [quotes:none]">
                {activeTopic.prompt}
              </q>
              <button
                type="button"
                onClick={() => runDebate(activeTopic)}
                disabled={isRunning}
                className="btn-ledger-primary disabled:opacity-60 disabled:cursor-not-allowed focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink-primary"
              >
                {hasPlayedOnce ? 'Run it again' : 'Run the debate'}
              </button>
            </div>

            {/* Interactive Graph Flow Bar */}
            <div className="flex flex-wrap items-center gap-2.5 mb-4 text-sm">
              {NODE_META.map((node, idx) => {
                const isOn = activeNode === node.id
                return (
                  <div key={node.id} className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => inspectNode(node.id)}
                      aria-pressed={isOn}
                      title={`Inspect ${node.name} node state`}
                      className={`border border-ink-primary px-3.5 py-1.5 font-semibold transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ink-primary ${
                        isOn
                          ? 'bg-chartreuse text-ink-primary'
                          : 'bg-paper text-ink-primary hover:bg-paper-elevated'
                      }`}
                    >
                      {node.name}
                    </button>
                    {idx < NODE_META.length - 1 && (
                      <span
                        className="w-6 border-t-2 border-ink-primary relative inline-block"
                        aria-hidden="true"
                      >
                        <span className="absolute -right-[1px] -top-[6px] border-[5px] border-transparent border-l-[8px] border-l-ink-primary border-r-0" />
                      </span>
                    )}
                  </div>
                )
              })}
              <small className="lg:ml-auto text-ink-muted font-mono text-xs">
                loops back while round &lt; max_rounds and consensus &lt; threshold
              </small>
            </div>

            {/* Three-Column Agent Cards */}
            <div
              ref={agentsRef}
              {...agentHighlight.getContainerProps()}
              className="relative grid grid-cols-1 md:grid-cols-3 border border-ink-primary bg-paper divide-y md:divide-y-0 md:divide-x divide-ink-primary"
            >
              <SlidingHighlightBackdrop
                activeIndex={agentHighlight.activeIndex}
                rect={agentHighlight.rect}
                shouldGlide={agentHighlight.shouldGlide}
              />

              {NODE_META.map((node, idx) => {
                const isOn = activeNode === node.id
                const nodeMessages = messages[node.id] || []
                const itemProps = agentHighlight.getItemProps(idx)
                return (
                  <div
                    key={node.id}
                    ref={itemProps.ref}
                    onPointerEnter={itemProps.onPointerEnter}
                    onClick={() => inspectNode(node.id)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault()
                        inspectNode(node.id)
                      }
                    }}
                    className={`relative z-10 p-4 md:min-h-[300px] transition-colors duration-[360ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none cursor-pointer focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ink-primary ${
                      isOn
                        ? 'bg-paper-elevated/55 shadow-[inset_0_4px_0_#D6FF2B]'
                        : 'bg-transparent'
                    }`}
                  >
                    <h3 className="font-display text-[22px] font-extrabold tracking-[-0.02em] text-ink-primary">
                      {node.name}
                    </h3>
                    <span className="text-[13px] text-ink-muted">{node.subtitle}</span>

                    {nodeMessages.map((msg) => {
                      const isCur =
                        streamingTarget &&
                        streamingTarget.node === node.id &&
                        streamingTarget.round === msg.round
                      return (
                        <p key={msg.round} className="text-[15px] leading-[1.45] mt-3.5 text-ink-primary">
                          <b className="inline-block font-mono text-[11px] uppercase tracking-wider px-1.5 py-0.5 mb-1 bg-paper-elevated border border-rule text-ink-primary">
                            Round {msg.round}
                          </b>
                          <span className="block text-ink-secondary">
                            {msg.text}
                            {isCur && (
                              <span
                                className="inline-block w-[7px] h-[1em] bg-ink-primary align-[-2px] ml-0.5 animate-pulse motion-reduce:hidden"
                                aria-hidden="true"
                              />
                            )}
                          </span>
                        </p>
                      )
                    })}
                  </div>
                )
              })}
            </div>

            {/* Lower Row: Consensus Gauge & LangGraph State */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-6 items-stretch">
              <div className="lg:col-span-5 border border-ink-primary/85 hover:border-ink-primary p-[18px] bg-paper hover:bg-[#EDF0DC] transition-[background-color,border-color] duration-[360ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none flex flex-col justify-between">
                <div>
                  <h4 className="font-sans font-semibold text-sm text-ink-primary">
                    Consensus, stops at 0.85
                  </h4>
                  <div className="font-display text-[56px] font-black tracking-[-0.05em] leading-[1.1] tabular-nums text-ink-primary mt-1">
                    {score.toFixed(2)}
                  </div>
                  <div className="h-[18px] bg-rule-subtle relative mt-2 border border-ink-primary/20">
                    <div
                      className={`h-full transition-[width,background-color] duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none ${
                        consensusReached ? 'bg-chartreuse' : 'bg-ink-primary'
                      }`}
                      style={{ width: `${Math.min(100, score * 100)}%` }}
                    />
                    <span
                      className="absolute left-[85%] -top-1.5 -bottom-1.5 border-l-2 border-ink-primary"
                      aria-hidden="true"
                    />
                  </div>
                </div>
                <p className="flex items-center justify-between text-[13px] text-ink-muted mt-3 tabular-nums">
                  <span>Round {round}</span>
                  <span>threshold 0.85</span>
                </p>
              </div>

              <div className="lg:col-span-7 border border-ink-primary/85 hover:border-ink-primary bg-paper-elevated hover:bg-[#EAEED9] transition-[background-color,border-color] duration-[360ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none flex flex-col">
                <h4 className="px-3.5 py-2.5 border-b border-ink-primary font-sans font-semibold text-sm text-ink-primary flex items-center justify-between">
                  <span>LangGraph state</span>
                  <span className="font-mono text-xs font-normal text-ink-muted">
                    Click any node or column to inspect
                  </span>
                </h4>
                <pre className="font-mono text-[13px] leading-[1.6] p-3.5 overflow-x-auto text-ink-primary">
                  <code>{JSON.stringify(graphState, null, 2)}</code>
                </pre>
              </div>
            </div>
          </div>

          {/* 4-Column Architecture Specs Strip */}
          <div
            {...specsHighlight.getContainerProps()}
            className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-ink-primary bg-paper"
          >
            <SlidingHighlightBackdrop
              activeIndex={specsHighlight.activeIndex}
              rect={specsHighlight.rect}
              shouldGlide={specsHighlight.shouldGlide}
            />

            {SPECS.map((spec, idx) => (
              <div
                key={spec.title}
                {...specsHighlight.getItemProps(idx)}
                className={`relative z-10 p-[18px] text-sm text-ink-muted bg-transparent border-rule ${
                  idx > 0 ? 'border-t' : ''
                } ${idx >= 2 ? 'sm:border-t' : 'sm:border-t-0'} ${
                  idx % 2 === 1 ? 'sm:border-l' : 'sm:border-l-0'
                } lg:border-t-0 ${idx > 0 ? 'lg:border-l' : 'lg:border-l-0'}`}
              >
                <b className="block text-ink-primary text-base font-bold mb-1">{spec.title}</b>
                <span>{spec.detail}</span>
              </div>
            ))}
          </div>
        </div>

        <p className="mt-4 text-[13px] text-ink-muted">
          This page plays a scripted replay of one run so it starts instantly. The live site runs real models. Built with LangGraph, FastAPI, Docker Compose and Python 3.11.
        </p>
      </div>
    </section>
  )
}

export default Projects
