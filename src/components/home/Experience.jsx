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

// Claps that burst out around the award preview on hover. Each flies from
// the photo's centre toward its own angle/distance, staggered so they keep
// popping while the pointer stays.
const CLAPS = Array.from({ length: 12 }, (_, index) => ({
  emoji: index % 5 === 4 ? '✨' : '👏',
  angle: index * 30 + (index % 2 ? 12 : -8),
  distance: 118 + (index % 3) * 18,
  size: 22 + (index % 4) * 3,
  delay: (index * 0.13).toFixed(2),
}))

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
                <span className="experience__claps" aria-hidden="true">
                  {CLAPS.map((clap, index) => (
                    <span
                      key={index}
                      className="experience__clap"
                      style={{
                        '--angle': `${clap.angle}deg`,
                        '--distance': `${clap.distance}px`,
                        '--size': `${clap.size}px`,
                        '--delay': `${clap.delay}s`,
                      }}
                    >
                      {clap.emoji}
                    </span>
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
