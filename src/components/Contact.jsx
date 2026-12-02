import { useState, useEffect, useRef } from 'react'
import { Mail, Linkedin, Github, ArrowUpRight } from 'lucide-react'
import MarkerHighlight from './MarkerHighlight'
import { useSlidingHighlight, SlidingHighlightBackdrop } from './SlidingHighlight'

const CONTACT_BTN_CLASS =
  'group/btn relative z-10 inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-mono uppercase tracking-wider font-semibold bg-transparent text-ink-primary border border-ink-primary transition-colors duration-200 focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink-primary'

const ICON_HOVER_CLASS =
  'transition-transform duration-150 group-hover/btn:-translate-y-0.5 motion-reduce:transform-none'

const ARROW_HOVER_CLASS =
  'transition-transform duration-150 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 motion-reduce:transform-none'

const Contact = () => {
  const [mailtoHref, setMailtoHref] = useState('#contact')
  const [inView, setInView] = useState(false)
  const sectionRef = useRef(null)
  const btnHighlight = useSlidingHighlight()

  useEffect(() => {
    const addr = ['navinacharya2000', 'gmail.com'].join('@')
    setMailtoHref(`mailto:${addr}`)

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) {
      setInView(true)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setInView(true)
            observer.disconnect()
          }
        })
      },
      { threshold: 0.2 }
    )

    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="bg-paper border-t border-ink-primary"
    >
      <div
        className={`ledger-container py-16 sm:py-20 transition-[opacity,transform] duration-[420ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none motion-reduce:transform-none ${
          inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2.5'
        }`}
      >
        {/* Section Identifier */}
        <div className="mb-5 flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-ink-muted">
          <span
            className="w-2 h-2 bg-chartreuse border border-ink-primary inline-block shrink-0"
            aria-hidden="true"
          />
          <span>05 / CONTACT — OPEN TO OPPORTUNITIES</span>
        </div>

        {/* Closing Statement */}
        <h2 className="w-full font-display font-black text-[clamp(2.6rem,6.8vw,6.35rem)] tracking-[-0.055em] leading-[0.95] text-ink-primary [text-wrap:wrap] mb-10">
          Let&rsquo;s build something that{' '}
          <MarkerHighlight active={inView} delayMs={180} className="px-1 py-0">
            ships.
          </MarkerHighlight>
        </h2>

        {/* Action Links */}
        <div
          {...btnHighlight.getContainerProps()}
          className="relative inline-flex flex-wrap items-center gap-2.5"
        >
          <SlidingHighlightBackdrop
            activeIndex={btnHighlight.activeIndex}
            rect={btnHighlight.rect}
            shouldGlide={btnHighlight.shouldGlide}
            highlightClassName="bg-chartreuse"
          />

          <a
            href={mailtoHref}
            {...btnHighlight.getItemProps(0)}
            className={CONTACT_BTN_CLASS}
          >
            <Mail size={15} className={ICON_HOVER_CLASS} aria-hidden="true" />
            <span>Email</span>
          </a>

          <a
            href="https://www.linkedin.com/in/nabin-acharya"
            target="_blank"
            rel="noopener noreferrer"
            {...btnHighlight.getItemProps(1)}
            className={CONTACT_BTN_CLASS}
          >
            <Linkedin size={15} className={ICON_HOVER_CLASS} aria-hidden="true" />
            <span>LinkedIn</span>
            <ArrowUpRight size={14} className={ARROW_HOVER_CLASS} aria-hidden="true" />
          </a>

          <a
            href="https://github.com/navin-star"
            target="_blank"
            rel="noopener noreferrer"
            {...btnHighlight.getItemProps(2)}
            className={CONTACT_BTN_CLASS}
          >
            <Github size={15} className={ICON_HOVER_CLASS} aria-hidden="true" />
            <span>GitHub</span>
            <ArrowUpRight size={14} className={ARROW_HOVER_CLASS} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}

export default Contact
