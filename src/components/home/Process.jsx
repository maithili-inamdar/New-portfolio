import { Container, Section, SectionHeading } from '../../design-system'
import Reveal from '../Reveal.jsx'
import './Process.css'

// Small line icons, one per step. They wiggle on card hover.
const ICONS = {
  target: (
    <>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="12" cy="12" r="1.2" fill="currentColor" />
    </>
  ),
  system: (
    <>
      <circle cx="12" cy="5" r="2.5" />
      <circle cx="5" cy="18" r="2.5" />
      <circle cx="19" cy="18" r="2.5" />
      <path d="M11 7.3 6.2 15.8M13 7.3l4.8 8.5M7.6 18h8.8" />
    </>
  ),
  loop: (
    <>
      <path d="M20 12a8 8 0 0 1-13.7 5.6M4 12a8 8 0 0 1 13.7-5.6" />
      <path d="M18 3v4h-4M6 21v-4h4" />
    </>
  ),
}

const STEPS = [
  {
    icon: 'target',
    title: 'Frame the right problem',
    mantra: "I don't open Figma until I can explain the problem in a sentence or two.",
    subtitle: 'Understand before designing',
    body: 'Define user needs, business goals, constraints, and the actual problem worth solving.',
    tags: ['Problem statements', 'User stories', 'Success criteria'],
  },
  {
    icon: 'system',
    title: 'Think in systems',
    mantra: "I check how a change affects the rest of the product, not just the screen I'm on.",
    subtitle: 'Design beyond individual screens',
    body: 'Understand workflows, dependencies, edge cases, and how decisions affect the wider product.',
    tags: ['Information architecture', 'Workflows', 'Design systems'],
  },
  {
    icon: 'loop',
    title: 'Iterate with intent',
    mantra: "I test early, listen to feedback, and change the design when it's wrong.",
    subtitle: 'Improve through evidence and feedback',
    body: 'Evaluate trade-offs, validate assumptions, incorporate feedback, and refine solutions as requirements evolve.',
    tags: ['Feedback loops', 'Trade-offs', 'Validation', 'Refinement'],
  },
]

function Process() {
  return (
    <Section spacing="md" className="process">
      <Container>
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow="How I work"
            heading="Non Negotiables that I follow - With or Without AI"
            className="process__heading"
          />

          <ol className="process__list">
            {STEPS.map((step, index) => (
              <li key={step.title} className="process__item" style={{ '--step': index }}>
                <span className="process__ghost" aria-hidden="true">{index + 1}</span>

                <span className="process__icon" aria-hidden="true">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    {ICONS[step.icon]}
                  </svg>
                </span>

                <h3 className="ds-text-h4 process__title">{step.title}</h3>
                <p className="ds-text-body-small process__mantra">{step.mantra}</p>
                <p className="ds-text-body-small process__subtitle">{step.subtitle}</p>
                <p className="ds-text-body-small process__body">{step.body}</p>

                <ul className="process__tags">
                  {step.tags.map((tag) => (
                    <li key={tag} className="ds-text-caption process__tag">{tag}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </Reveal>
      </Container>
    </Section>
  )
}

export default Process
