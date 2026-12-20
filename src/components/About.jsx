import { useState } from 'react'
import { useSlidingHighlight, SlidingHighlightBackdrop } from './SlidingHighlight'
import RevealHeading from './RevealHeading'
import CardIllustration from './CardIllustration'
import {
  ArrowUpRight,
  Copy,
  Check,
  MapPin,
  Cloud,
  Brain,
  Cpu,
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

const CARD_SURFACE_CLASS =
  'group portfolio-card min-w-0'

const LAB_CARD_CLASS =
  'group portfolio-card min-w-0'

const EXTERNAL_LINK_CLASS =
  'group/link inline-flex items-center gap-1.5 font-sans text-sm font-bold text-ink-primary hover:text-ink-primary transition-colors duration-150 focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink-primary'

const ARROW_HOVER_CLASS =
  'transition-transform duration-150 group-hover/link:translate-x-1 motion-reduce:transform-none'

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
      <div className="ledger-container py-12 sm:py-20">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-end mb-10">
          <h2 className="lg:col-span-8 font-display font-black text-[clamp(2.4rem,6vw,5rem)] tracking-[-0.04em] leading-[0.92] text-ink-primary">
            <RevealHeading>About.</RevealHeading>
          </h2>
          <p className="lg:col-span-4 font-sans text-[15px] text-ink-muted leading-relaxed lg:pb-1">
            Education, published research, and certifications.
          </p>
        </div>

        {/* Main Dossier Stack */}
        <div className="flex flex-col gap-7 sm:gap-8">
          {/* Top Row: Education + Research Publication */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-7 sm:gap-8 items-stretch">
              {/* Education (5 cols) */}
              <article
                aria-label="Education"
                className={`${CARD_SURFACE_CLASS} md:col-span-5 p-6 sm:p-7 flex flex-col`}
              >
                <div className="flex items-start justify-between gap-3 mb-5">
                  <CardIllustration name="education" size="md" />
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider tabular-nums text-ink-primary bg-paper-elevated border border-ink-primary rounded-full px-2.5 py-1">
                    2020–2024
                  </span>
                </div>

                <div className="flex flex-col flex-1 justify-between">
                  <div>
                    <h3 className="font-display text-[22px] font-extrabold tracking-[-0.025em] leading-[1.2] text-ink-primary">
                      B.E. Information Science &amp; Engineering
                    </h3>

                    <div className="mt-4 flex items-baseline gap-2">
                      <b className="font-display text-[clamp(2.5rem,3.8vw,3.25rem)] font-black tracking-[-0.04em] leading-none text-ink-primary tabular-nums">
                        9.2
                      </b>
                      <span className="font-mono text-xs text-ink-muted tabular-nums">
                        / 10 CGPA
                      </span>
                    </div>
                  </div>

                  <p className="text-[15px] text-ink-secondary mt-5 pt-4 border-t border-rule/80 flex items-start gap-1.5 leading-relaxed">
                    <MapPin size={15} strokeWidth={1.9} className="text-ink-primary shrink-0 mt-1" aria-hidden="true" />
                    <span>Cambridge Institute of Technology, Bangalore</span>
                  </p>
                </div>
              </article>

              {/* Publication (7 cols) */}
              <article className="group paper-sheet md:col-span-7 p-6 sm:p-7 flex flex-col min-w-0">
                <div className="flex items-start justify-between gap-3 mb-5">
                  <CardIllustration name="publication" size="md" />
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider tabular-nums text-ink-primary bg-paper-elevated border border-ink-primary rounded-full px-2.5 py-1">
                    IEEE NMITCON 2023
                  </span>
                </div>

                <h3 className="font-display text-[22px] sm:text-[24px] font-extrabold tracking-[-0.025em] leading-[1.2] text-ink-primary">
                  Indian Food Segmentation and Calorie Estimation using Masked CNNs
                </h3>

                <p className="text-[15px] text-ink-secondary leading-relaxed mt-3">
                  Isolates individual plated items to estimate per-portion calories.
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-1.5" aria-label="Research keywords">
                  {METHODOLOGY_TAGS.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-full border border-ink-primary/20 bg-paper-elevated font-mono text-[11px] text-ink-primary"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-auto pt-6">
                  <div className="pt-4 border-t border-rule/80 flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
                    <span className="font-mono text-[11px] text-ink-muted min-w-0 break-all sm:break-normal">
                      DOI:{' '}
                      <span className="text-ink-primary select-all">
                        10.1109/NMITCON58196.2023.10275885
                      </span>
                    </span>

                    <div className="flex items-center gap-4 shrink-0">
                      <button
                        type="button"
                        onClick={() => setShowBibtex((prev) => !prev)}
                        aria-expanded={showBibtex}
                        className={`font-sans text-sm font-semibold text-ink-primary underline underline-offset-4 decoration-ink-primary/40 px-1.5 py-0.5 rounded-md transition-colors duration-150 focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink-primary ${
                          showBibtex ? 'bg-chartreuse font-bold' : 'hover:bg-chartreuse'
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
                        <ArrowUpRight size={15} strokeWidth={2.2} className={ARROW_HOVER_CLASS} aria-hidden="true" />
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
                      <div className="rounded-xl border border-ink-primary/30 bg-paper-elevated/60 overflow-hidden">
                        <div className="px-3 py-1.5 border-b border-rule flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                          <span>BibTeX Citation</span>
                          <button
                            type="button"
                            tabIndex={showBibtex ? 0 : -1}
                            onClick={handleCopyBibtex}
                            className="inline-flex items-center gap-1 text-ink-primary font-semibold hover:bg-chartreuse px-1.5 py-0.5 rounded transition-colors duration-150 focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink-primary"
                          >
                            {copiedBibtex ? (
                              <Check size={11} strokeWidth={1.75} aria-hidden="true" />
                            ) : (
                              <Copy size={11} strokeWidth={1.75} aria-hidden="true" />
                            )}
                            <span>{copiedBibtex ? 'Copied' : 'Copy'}</span>
                          </button>
                        </div>
                        <pre className="p-3 font-mono text-[11px] leading-relaxed overflow-x-auto text-ink-primary">
                          <code>{BIBTEX_ENTRY}</code>
                        </pre>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            </div>

            {/* Middle Block: Certifications Registry */}
            <div className="portfolio-card min-w-0">
              <div className="px-6 sm:px-7 pt-6 sm:pt-7 pb-5 border-b border-rule/80 flex items-center justify-between gap-4">
                <div className="flex items-center gap-4 min-w-0">
                  <CardIllustration name="certifications" size="md" />
                  <h3 className="font-display text-[22px] font-extrabold tracking-[-0.025em] leading-[1.15] text-ink-primary min-w-0">
                    Certifications
                  </h3>
                </div>
                <span className="font-mono text-xs font-semibold tabular-nums text-ink-primary bg-paper-elevated border border-ink-primary rounded-full px-3 py-1 shrink-0">
                  0{CERTIFICATIONS.length}
                </span>
              </div>

              <div
                className="relative overflow-hidden rounded-b-[18px]"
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
                      className={`relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-x-4 gap-y-2 px-6 sm:px-7 py-4 sm:py-5 ${
                        idx > 0 ? 'border-t border-rule/80' : ''
                      }`}
                    >
                      <div className="flex items-start sm:items-center gap-3.5 min-w-0">
                        <span
                          className={`w-9 h-9 rounded-xl border-2 grid place-items-center text-ink-primary shrink-0 transition-colors duration-300 motion-reduce:transition-none mt-0.5 sm:mt-0 ${
                            isHovered
                              ? 'bg-chartreuse border-ink-primary'
                              : 'bg-paper-elevated border-ink-primary/80'
                          }`}
                          aria-hidden="true"
                        >
                          <Icon size={16} strokeWidth={2} />
                        </span>

                        <div className="min-w-0">
                          <div className="font-sans text-[15px] font-bold text-ink-primary leading-snug">
                            {title}
                          </div>
                          <div className="mt-0.5 flex flex-wrap items-center gap-2 font-mono text-[11px] text-ink-muted">
                            <span>{issuer}</span>
                            {code && (
                              <span className="px-2 py-px rounded-full border border-ink-primary/30 bg-paper-elevated text-ink-primary text-[10px] font-semibold uppercase tracking-wider">
                                {code}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      <span
                        className={`pl-12 sm:pl-0 font-mono text-xs tabular-nums sm:text-right whitespace-nowrap shrink-0 transition-colors duration-300 motion-reduce:transition-none ${
                          isHovered ? 'text-ink-primary font-semibold' : 'text-ink-muted'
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
            <article className={`${LAB_CARD_CLASS} p-6 sm:p-7 flex flex-col justify-between`}>
              <div>
                <div className="flex items-start justify-between gap-4 mb-5">
                  <CardIllustration name="lab" size="md" />
                </div>

                <h3 className="font-display text-[22px] sm:text-[24px] font-extrabold tracking-[-0.025em] leading-[1.2] text-ink-primary">
                  Outside work
                </h3>

                <p className="text-[15px] text-ink-secondary leading-relaxed mt-2.5 max-w-3xl">
                  Independent Python projects exploring agentic workflows, clean boundaries, and repeatable tests.
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-rule/80 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-1.5" aria-label="Independent engineering focus">
                  {FOCUS_TAGS.map((label) => (
                    <span
                      key={label}
                      className="px-2.5 py-1 rounded-full border border-ink-primary/20 bg-paper-elevated font-mono text-[11px] text-ink-primary"
                    >
                      {label}
                    </span>
                  ))}
                </div>

                <a
                  href="https://github.com/navin-star"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={EXTERNAL_LINK_CLASS}
                >
                  <Github size={15} strokeWidth={2} aria-hidden="true" />
                  <span>Explore GitHub</span>
                  <ArrowUpRight size={15} strokeWidth={2.2} className={ARROW_HOVER_CLASS} aria-hidden="true" />
                </a>
              </div>
            </article>
        </div>
      </div>
    </section>
  )
}

export default About
