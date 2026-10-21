import { useRef } from 'react'
import { Section, Container, Grid, GridItem, Badge } from '../../design-system'
import { heroContent } from './heroContent.js'
import './Hero.css'

// Small line icons for the floating focus tags (stroke follows currentColor).
const tagIcons = {
  research: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="6.5" />
      <path d="m20 20-4.2-4.2" />
    </svg>
  ),
  interface: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 3.5 18.5 10l-6 1.8L10.7 18 5 3.5Z" />
      <path d="m12.6 11.9 5 5" />
    </svg>
  ),
  prototype: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2.5" y="4" width="7" height="6" rx="1.5" />
      <rect x="14.5" y="14" width="7" height="6" rx="1.5" />
      <path d="M6 10v3.5a2.5 2.5 0 0 0 2.5 2.5h6" />
    </svg>
  ),
  system: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3.5" y="3.5" width="7" height="7" rx="1.5" />
      <rect x="13.5" y="3.5" width="7" height="7" rx="3.5" />
      <rect x="3.5" y="13.5" width="7" height="7" rx="3.5" />
      <rect x="13.5" y="13.5" width="7" height="7" rx="1.5" />
    </svg>
  ),
}

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function Hero() {
  const { roleLabel, greeting, headline, description, visual, focusTags } = heroContent
  const stageRef = useRef(null)

  // Portrait parallax: publish the cursor position as -1..1 CSS vars so
  // each layer can shift by its own depth. Mouse only - touch stays still.
  function handlePointerMove(event) {
    const stage = stageRef.current
    if (!stage || event.pointerType !== 'mouse' || prefersReducedMotion()) return
    const rect = stage.getBoundingClientRect()
    const mx = ((event.clientX - rect.left) / rect.width) * 2 - 1
    const my = ((event.clientY - rect.top) / rect.height) * 2 - 1
    stage.style.setProperty('--mx', Math.max(-1, Math.min(1, mx)).toFixed(3))
    stage.style.setProperty('--my', Math.max(-1, Math.min(1, my)).toFixed(3))
  }

  function handlePointerLeave() {
    stageRef.current?.style.setProperty('--mx', '0')
    stageRef.current?.style.setProperty('--my', '0')
  }

  return (
    <Section spacing="sm" className="home-hero">
      <Container size="wide">
        <div className="home-hero__card">
          <Grid columns={12} gap="lg" className="home-hero__grid">
            <GridItem span={7} className="home-hero__content">
              <Badge variant="outline">{roleLabel}</Badge>
              <p className="ds-text-h4 home-hero__greeting">{greeting}</p>
              <h1 className="ds-text-display home-hero__headline">{headline}</h1>
              <p className="ds-text-body-large home-hero__description">{description}</p>
            </GridItem>
            <GridItem span={5} className="home-hero__visual">
              <div
                className="home-hero__stage"
                ref={stageRef}
                onPointerMove={handlePointerMove}
                onPointerLeave={handlePointerLeave}
              >
                <div className="home-hero__portrait">
                  <div className="home-hero__portrait-backdrop" aria-hidden="true" />
                  <div className="home-hero__portrait-dots" aria-hidden="true" />
                  <div className="home-hero__portrait-dots home-hero__portrait-dots--top" aria-hidden="true" />
                  {[1, 2, 3].map((n) => (
                    <svg
                      key={n}
                      viewBox="0 0 24 24"
                      className={`home-hero__sparkle home-hero__sparkle--${n}`}
                      aria-hidden="true"
                    >
                      <path d="M12 1C12.7 7 17 11.3 23 12C17 12.7 12.7 17 12 23C11.3 17 7 12.7 1 12C7 11.3 11.3 7 12 1Z" />
                    </svg>
                  ))}
                  <div className="home-hero__portrait-frame">
                    <img
                      src={visual.src}
                      alt={visual.alt}
                      className="home-hero__portrait-img"
                      width="720"
                      height="960"
                      fetchPriority="high"
                      decoding="async"
                    />
                  </div>
                  <span className="home-hero__hello" aria-hidden="true">
                    {visual.hello} <span className="home-hero__hello-wave">👋</span>
                  </span>
                  <ul className="home-hero__tags" aria-label="Focus areas">
                    {focusTags.map((tag, index) => (
                      <li key={tag.label} className={`home-hero__tag home-hero__tag--${index + 1}`}>
                        <span className="home-hero__tag-icon" aria-hidden="true">
                          {tagIcons[tag.icon]}
                        </span>
                        <span className="home-hero__tag-label">{tag.label}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </GridItem>
          </Grid>
        </div>
      </Container>
    </Section>
  )
}

export default Hero
