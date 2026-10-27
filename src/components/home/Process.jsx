import { Container, Section, SectionHeading } from '../../design-system'
import Reveal from '../Reveal.jsx'
import './Process.css'

const STEPS = [
  {
    title: 'Frame the right problem',
    subtitle: 'Understand before designing',
    body: 'Define user needs, business goals, constraints, and the actual problem worth solving.',
    tags: ['Problem statements', 'User stories', 'Success criteria'],
  },
  {
    title: 'Think in systems',
    subtitle: 'Design beyond individual screens',
    body: 'Understand workflows, dependencies, edge cases, and how decisions affect the wider product.',
    tags: ['Information architecture', 'Workflows', 'Design systems'],
  },
  {
    title: 'Iterate with intent',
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
            heading="Three non-negotiable steps -- with or without AI that I follow"
            className="process__heading"
          />

          <ol className="process__list">
            {STEPS.map((step, index) => (
              <li key={step.title} className="process__item">
                <span className="process__number ds-text-label">{index + 1}</span>
                <h3 className="ds-text-h4 process__title">{step.title}</h3>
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
