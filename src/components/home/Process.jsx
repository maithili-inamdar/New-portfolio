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
    quote: 'I need to know why before deciding what.',
    body: 'I get clear on the user, the need, and the problem before exploring solutions.',
    tags: ['User needs', 'Business goals'],
  },
  {
    icon: 'system',
    title: 'Think in systems',
    quote: 'One screen rarely tells the whole story.',
    body: 'I look at how workflows, people, and product decisions connect beyond the screen.',
    tags: ['Workflows', 'Dependencies', 'Design systems'],
  },
  {
    icon: 'loop',
    title: 'Iterate with intent',
    quote: "First ideas aren't always the best ones.",
    body: "I test assumptions, learn from feedback, and adjust when something isn't working.",
    tags: ['Feedback', 'Testing', 'Refinement'],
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
            heading="Three principles I stand by - with or without AI"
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
                <p className="ds-text-body-small process__quote">&ldquo;{step.quote}&rdquo;</p>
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
