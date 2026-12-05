import { useState } from 'react'
import { useSlidingHighlight, SlidingHighlightBackdrop } from './SlidingHighlight'
import RevealHeading from './RevealHeading'
import {
  ArrowUpRight,
  Copy,
  Check,
  GraduationCap,
  MapPin,
  FileText,
  Award,
  Cloud,
  Brain,
  Cpu,
  Code2,
  Github,
} from 'lucide-react'

const CERTIFICATIONS = [
  {
    date: 'September 2026',
    title: 'Azure AI Apps and Agents Developer Associate',
    issuer: 'Microsoft',
    code: 'AI-103',
    Icon: Cloud,
  },
  {
    date: 'July 2026',
    title: 'Building and Evaluating Advanced RAG',
    issuer: 'DeepLearning.AI',
    Icon: Brain,
  },
  {
    date: 'June 2023',
    title: 'Artificial Intelligence Certification',
    issuer: 'Samsung Innovation Campus',
    Icon: Cpu,
  },
]

const METHODOLOGY_TAGS = ['Computer Vision', 'Masked R-CNN', 'Image Segmentation']
const FOCUS_TAGS = ['Agentic AI', 'Python', 'Software Architecture', 'Testing']

const BIBTEX_ENTRY = `@inproceedings{acharya2023indianfood,
  author    = {Acharya, Nabin},
  title     = {Indian Food Segmentation and Calorie Estimation using Masked CNNs},
  booktitle = {2023 International Conference on Network, Multimedia and Information Technology (NMITCON)},
  year      = {2023},
  publisher = {IEEE},
  doi       = {10.1109/NMITCON58196.2023.10275885}
}`

const HEADER_ICON_PROPS = {
  size: 14,
  strokeWidth: 1.75,
  className: 'text-ink-primary shrink-0',
  'aria-hidden': true,
}

const CARD_SURFACE_CLASS =
  'group border border-ink-primary bg-paper transition-colors duration-[360ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#EDF0DC] motion-reduce:transition-none'

const LAB_CARD_CLASS =
  'group border border-ink-primary/75 bg-paper transition-[background-color,border-color] duration-[360ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-ink-primary hover:bg-[#EDF0DC] motion-reduce:transition-none'

const EXTERNAL_LINK_CLASS =
  'group/link inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider font-semibold text-ink-primary border border-ink-primary px-2 py-0.5 bg-paper hover:bg-chartreuse transition-colors duration-150 focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink-primary'

const ARROW_HOVER_CLASS =
  'transition-transform duration-150 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 motion-reduce:transform-none'

const About = () => {
  const [showBibtex, setShowBibtex] = useState(false)
  const [copiedBibtex, setCopiedBibtex] = useState(false)
  const certHighlight = useSlidingHighlight()

  const handleCopyBibtex = async () => {
    try {
      await navigator.clipboard.writeText(BIBTEX_ENTRY)
      setCopiedBibtex(true)
      setTimeout(() => setCopiedBibtex(false), 2000)
    } catch {
      setCopiedBibtex(false)
    }
  }

  return (
    <section id="about" className="bg-paper">
      <div className="ledger-container py-16 sm:py-20">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-end mb-10">
          <h2 className="lg:col-span-8 font-display font-black text-[clamp(2.4rem,6vw,5rem)] tracking-[-0.04em] leading-[0.92] text-ink-primary">
            <RevealHeading>About.</RevealHeading>
          </h2>
          <p className="lg:col-span-4 font-sans text-[15px] text-ink-muted leading-relaxed lg:pb-1">
            Bridging generative models with enterprise Python infrastructure.
          </p>
        </div>

        {/* Main Dossier Stack */}
        <div className="flex flex-col gap-6">
          {/* Top Row: Education + Research Publication */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
              {/* Education (5 cols) */}
              <article className={`${CARD_SURFACE_CLASS} md:col-span-5 p-5 flex flex-col min-w-0`}>
                <div className="pb-3 border-b border-rule flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                  <span className="inline-flex items-center gap-1.5 text-ink-primary font-semibold">
                    <GraduationCap {...HEADER_ICON_PROPS} />
                    <span>Education</span>
                  </span>
                  <span className="tabular-nums text-ink-primary">2020–2024</span>
                </div>

                <div className="my-auto py-4">
                  <div className="flex items-baseline gap-1.5">
                    <b className="font-display text-[clamp(2.75rem,4vw,3.5rem)] font-black tracking-[-0.04em] leading-none text-ink-primary tabular-nums">
                      9.2
                    </b>
                    <span className="font-mono text-xs text-ink-muted tabular-nums">
                      / 10 CGPA
                    </span>
                  </div>

                  <div className="mt-4 pt-4 border-t border-rule">
                    <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted mb-1.5">
                      FIELD / INFORMATION SCIENCE
                    </div>
                    <h3 className="font-display text-lg font-extrabold tracking-[-0.02em] leading-snug text-ink-primary">
                      B.E. Information Science &amp; Engineering
                    </h3>
                    <p className="text-sm text-ink-muted mt-1.5 flex items-start gap-1.5 leading-snug">
                      <MapPin size={13} strokeWidth={1.75} className="text-ink-muted shrink-0 mt-0.5" aria-hidden="true" />
                      <span>Cambridge Institute of Technology, Bangalore</span>
                    </p>
                  </div>
                </div>

                <div className="pt-3 border-t border-rule flex items-center gap-3 font-mono text-[11px] text-ink-muted tabular-nums">
                  <span>2020</span>
                  <span className="flex-1 flex items-center" aria-hidden="true">
                    <span className="w-1.5 h-1.5 bg-ink-primary inline-block shrink-0" />
                    <span className="h-px flex-1 bg-rule" />
                    <span className="w-1.5 h-1.5 bg-chartreuse border border-ink-primary inline-block shrink-0" />
                  </span>
                  <span className="text-ink-primary font-semibold">2024</span>
                </div>
              </article>

              {/* Publication (7 cols) */}
              <article className="group paper-sheet border border-ink-primary md:col-span-7 p-5 flex flex-col min-w-0">
                <div className="pb-3 border-b border-rule flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-wider">
                  <span className="inline-flex items-center gap-1.5 text-ink-primary font-semibold">
                    <FileText {...HEADER_ICON_PROPS} />
                    <span>IEEE NMITCON 2023</span>
                  </span>
                  <span className="text-ink-muted tabular-nums">RESEARCH PAPER / 01</span>
                </div>

                <h3 className="font-['IBM_Plex_Serif',Georgia,serif] text-lg sm:text-[20px] font-semibold tracking-[-0.01em] leading-[1.26] text-ink-primary mt-4 [text-rendering:optimizeLegibility]">
                  Indian Food Segmentation and Calorie Estimation using Masked CNNs
                </h3>

                <div className="mt-4 pt-3 border-t border-rule">
                  <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted mb-1.5">
                    Abstract
                  </div>
                  <p className="text-sm text-ink-secondary leading-relaxed">
                    Instance segmentation with Masked R-CNN to isolate plated food items and estimate per-portion calories.
                  </p>
                </div>

                <div className="mt-3.5 pt-2.5 border-t border-rule/70 flex flex-wrap items-baseline gap-x-2 gap-y-1" aria-label="Research keywords">
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted mr-1">
                    Keywords —
                  </span>
                  {METHODOLOGY_TAGS.map((tag, idx) => (
                    <span key={tag} className="inline-flex items-baseline gap-2 font-mono text-[11px] text-ink-primary">
                      <span>{tag}</span>
                      {idx < METHODOLOGY_TAGS.length - 1 && (
                        <span className="text-ink-muted" aria-hidden="true">·</span>
                      )}
                    </span>
                  ))}
                </div>

                <div className="mt-auto pt-4">
                  <div className="pt-3 border-t border-rule flex flex-wrap items-center justify-between gap-x-4 gap-y-2 font-mono text-[11px]">
                    <span className="text-ink-muted min-w-0 break-all sm:break-normal">
                      DOI:{' '}
                      <span className="text-ink-primary select-all">
                        10.1109/NMITCON58196.2023.10275885
                      </span>
                    </span>

                    <div className="flex items-center gap-3 shrink-0">
                      <button
                        type="button"
                        onClick={() => setShowBibtex((prev) => !prev)}
                        aria-expanded={showBibtex}
                        className={`font-mono text-[11px] uppercase tracking-wider text-ink-primary underline underline-offset-4 decoration-rule px-1.5 py-0.5 transition-colors duration-150 focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink-primary ${
                          showBibtex ? 'bg-chartreuse font-semibold' : 'hover:bg-chartreuse'
                        }`}
                      >
                        {showBibtex ? 'Hide BibTeX' : 'Cite / BibTeX'}
                      </button>

                      <a
                        href="https://doi.org/10.1109/NMITCON58196.2023.10275885"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={EXTERNAL_LINK_CLASS}
                      >
                        <span>IEEE Xplore</span>
                        <ArrowUpRight size={12} strokeWidth={1.75} className={ARROW_HOVER_CLASS} aria-hidden="true" />
                      </a>
                    </div>
                  </div>

                  <div
                    aria-hidden={!showBibtex}
                    className={`grid transition-[grid-template-rows,opacity,margin] duration-[260ms] ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none ${
                      showBibtex ? 'grid-rows-[1fr] opacity-100 mt-3' : 'grid-rows-[0fr] opacity-0 mt-0'
                    }`}
                  >
                    <div className="overflow-hidden min-h-0">
                      <div className="border border-rule bg-paper">
                        <div className="px-2.5 py-1.5 border-b border-rule flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                          <span>BibTeX Citation</span>
                          <button
                            type="button"
                            tabIndex={showBibtex ? 0 : -1}
                            onClick={handleCopyBibtex}
                            className="inline-flex items-center gap-1 text-ink-primary font-semibold hover:bg-chartreuse px-1.5 py-0.5 transition-colors duration-150 focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink-primary"
                          >
                            {copiedBibtex ? (
                              <Check size={11} strokeWidth={1.75} aria-hidden="true" />
                            ) : (
                              <Copy size={11} strokeWidth={1.75} aria-hidden="true" />
                            )}
                            <span>{copiedBibtex ? 'Copied' : 'Copy'}</span>
                          </button>
                        </div>
                        <pre className="p-2.5 font-mono text-[11px] leading-relaxed overflow-x-auto text-ink-primary">
                          <code>{BIBTEX_ENTRY}</code>
                        </pre>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            </div>

            {/* Middle Block: Certifications Registry */}
            <div className="border border-ink-primary bg-paper min-w-0">
              <div className="px-5 py-3 bg-paper-elevated border-b border-rule flex items-center justify-between font-mono text-[11px] uppercase tracking-wider">
                <span className="inline-flex items-center gap-1.5 text-ink-primary font-semibold">
                  <Award {...HEADER_ICON_PROPS} />
                  <span>Certifications</span>
                </span>
                <span className="tabular-nums text-ink-muted">0{CERTIFICATIONS.length}</span>
              </div>

              <div
                className="relative"
                {...certHighlight.getContainerProps()}
              >
                <SlidingHighlightBackdrop
                  activeIndex={certHighlight.activeIndex}
                  rect={certHighlight.rect}
                  shouldGlide={certHighlight.shouldGlide}
                />

                {CERTIFICATIONS.map(({ title, issuer, code, date, Icon }, idx) => {
                  const isHovered = certHighlight.activeIndex === idx
                  return (
                    <div
                      key={title}
                      {...certHighlight.getItemProps(idx)}
                      className={`relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-x-4 gap-y-1.5 px-5 py-3.5 ${
                        idx > 0 ? 'border-t border-rule' : ''
                      }`}
                    >
                      <div className="flex items-start sm:items-center gap-3 min-w-0">
                        <span
                          className={`w-7 h-7 border grid place-items-center text-ink-primary shrink-0 transition-colors duration-300 motion-reduce:transition-none mt-0.5 sm:mt-0 ${
                            isHovered
                              ? 'bg-chartreuse border-ink-primary'
                              : 'bg-paper-elevated border-rule'
                          }`}
                          aria-hidden="true"
                        >
                          <Icon size={14} strokeWidth={1.75} />
                        </span>

                        <div className="min-w-0">
                          <div className="font-sans text-sm font-semibold text-ink-primary leading-snug">
                            {title}
                          </div>
                          <div className="mt-0.5 flex flex-wrap items-center gap-2 font-mono text-[11px] text-ink-muted">
                            <span>{issuer}</span>
                            {code && (
                              <span className="px-1.5 py-px border border-rule bg-paper-elevated text-ink-primary text-[10px] uppercase tracking-wider">
                                {code}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      <span
                        className={`pl-10 sm:pl-0 font-mono text-xs tabular-nums sm:text-right whitespace-nowrap shrink-0 transition-colors duration-300 motion-reduce:transition-none ${
                          isHovered ? 'text-ink-primary' : 'text-ink-muted'
                        }`}
                      >
                        {date}
                      </span>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Bottom Block: Beyond the Workplace (Independent Engineering Lab) */}
            <article className={`${LAB_CARD_CLASS} p-5 flex flex-col justify-between min-w-0`}>
              <div>
                <div className="pb-3 border-b border-rule flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider font-semibold text-ink-primary">
                    <span
                      className="w-2 h-2 bg-chartreuse border border-ink-primary inline-block shrink-0"
                      aria-hidden="true"
                    />
                    <Code2 {...HEADER_ICON_PROPS} />
                    <span>Beyond the workplace</span>
                  </span>

                  <a
                    href="https://github.com/navin-star"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={EXTERNAL_LINK_CLASS}
                  >
                    <Github size={12} strokeWidth={1.75} aria-hidden="true" />
                    <span>GitHub</span>
                    <ArrowUpRight size={12} strokeWidth={1.75} className={ARROW_HOVER_CLASS} aria-hidden="true" />
                  </a>
                </div>

                <h3 className="font-display text-lg font-extrabold tracking-[-0.02em] leading-snug text-ink-primary mt-3.5">
                  Engineering beyond assigned problems.
                </h3>

                <p className="text-sm text-ink-secondary leading-relaxed mt-1.5">
                  Open-source agentic architectures with port-and-adapter boundaries, pluggable model providers, and deterministic test suites.
                </p>
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5" aria-label="Independent engineering focus">
                {FOCUS_TAGS.map((label) => (
                  <span
                    key={label}
                    className="px-2 py-0.5 border border-rule bg-paper-elevated font-mono text-[11px] text-ink-secondary transition-colors duration-150 group-hover:border-ink-primary/40"
                  >
                    {label}
                  </span>
                ))}
              </div>
            </article>
        </div>
      </div>
    </section>
  )
}

export default About
