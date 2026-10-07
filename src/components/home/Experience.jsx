import { Container, Section, SectionHeading, ImageFrame } from '../../design-system'
import Reveal from '../Reveal.jsx'
import './Experience.css'

function StarIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2.5l2.7 6.5 7 .6-5.3 4.6 1.6 6.9L12 17.3 5.9 21.1l1.6-6.9L2.3 9.6l7-.6L12 2.5Z" />
    </svg>
  )
}

// Paper confetti that pops once from the award preview on hover. Values
// come from a small seeded generator so the burst looks random but is
// identical on every render.
const CONFETTI_COLORS = ['#f5c542', '#e8a93a', '#ffe08a', 'var(--ds-color-accent)', '#ff8fb1', '#fff4d6']
// Weighted toward strips and long ribbons so the burst reads as paper streamers.
const CONFETTI_SHAPES = ['strip', 'ribbon', 'square', 'strip', 'dot', 'ribbon', 'strip']

function seeded(seed) {
  let value = seed
  return () => {
    value = (value * 16807) % 2147483647
    return (value - 1) / 2147483646
  }
}

const CONFETTI = (() => {
  const random = seeded(7)
  return Array.from({ length: 34 }, (_, index) => ({
    color: CONFETTI_COLORS[index % CONFETTI_COLORS.length],
    shape: CONFETTI_SHAPES[index % CONFETTI_SHAPES.length],
    x: Math.round((random() * 2 - 1) * 150),
    peak: Math.round(-60 - random() * 90),
    fall: Math.round(70 + random() * 110),
    spin: Math.round((random() > 0.5 ? 1 : -1) * (360 + random() * 540)),
    delay: (random() * 0.08).toFixed(3),
    duration: (1.1 + random() * 0.5).toFixed(2),
  }))
})()

const HIGHLIGHTS = [
  'Designed enterprise SaaS and healthcare products across web and mobile - EHR, mental health, HR management, and field service management tools.',
  'Partnered with product managers, engineers, and QA to turn business requirements into scalable user experiences.',
  'Led user flows, information architecture, wireframes, and high-fidelity prototypes from discovery through implementation.',
  'Built and evolved reusable design system components to improve product consistency and development speed.',
  'Simplified complex, information-heavy workflows by identifying usability gaps and designing more intuitive solutions.',
]

function Experience() {
  return (
    <Section spacing="lg" className="experience">
      <Container>
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow="Experience"
            className="experience__heading"
          />

          <div className="experience__card">
            <div className="experience__header">
              <img
                src="/images/profile/thinkitive logo.jpg"
                alt="Thinkitive Technologies logo"
                className="experience__avatar"
              />
              <div className="experience__role">
                <h3 className="ds-text-h4 experience__title">UX/UI Designer</h3>
                <p className="ds-text-body-small experience__company">Thinkitive Technologies &middot; Full-time</p>
                <p className="ds-text-caption experience__meta">August 2024 - November 2026 &middot; On-site</p>
              </div>
            </div>

            <ul className="experience__list">
              {HIGHLIGHTS.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <div className="experience__recognition">
              <div className="experience__recognition-image-wrap">
                <ImageFrame
                  ratio="1:1"
                  radius="md"
                  fit="cover"
                  src="/images/gallery/Award.jpeg"
                  alt="Star Performer of the Year award"
                  className="experience__recognition-image"
                />
                <img
                  src="/images/gallery/Award.jpeg"
                  alt=""
                  aria-hidden="true"
                  className="experience__recognition-preview"
                />
                <span className="experience__hover-hint" aria-hidden="true">
                  <svg viewBox="0 0 28 22" className="experience__hover-hint-arrow">
                    <path d="M26 18C17 18 9 14 4 4" />
                    <path d="M4 4l.6 6.4M4 4l6.2 1.6" />
                  </svg>
                  psst… hover me!
                </span>
                <span className="experience__confetti" aria-hidden="true">
                  {CONFETTI.map((piece, index) => (
                    <span
                      key={index}
                      className={`experience__confetti-piece experience__confetti-piece--${piece.shape}`}
                      style={{
                        '--color': piece.color,
                        '--x': `${piece.x}px`,
                        '--peak': `${piece.peak}px`,
                        '--fall': `${piece.fall}px`,
                        '--spin': `${piece.spin}deg`,
                        '--delay': `${piece.delay}s`,
                        '--duration': `${piece.duration}s`,
                      }}
                    />
                  ))}
                </span>
              </div>
              <p className="ds-text-body-small experience__recognition-text">
                <StarIcon />
                <span>
                  <strong>Star Performer of the Year</strong> - recognised in 2025 for the work and products
                  I contributed to.
                </span>
              </p>
            </div>
          </div>
        </Reveal>
      </Container>
    </Section>
  )
}

export default Experience
