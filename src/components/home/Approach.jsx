import { Container, Section } from '../../design-system'
import Reveal from '../Reveal.jsx'
import './Approach.css'

// Each statement can carry one highlighted phrase, drawn in like a
// highlighter pen as the row scrolls into view.
const LESSONS = [
  {
    label: 'Look beyond the obvious',
    before: "The real problem isn't always the ",
    mark: 'obvious one',
    after: '.',
    tags: ['User context', 'Problem framing', 'Workflows'],
  },
  {
    label: 'Explore with AI',
    before: 'Use AI to ',
    mark: 'explore more',
    after: ', not think less.',
    tags: ['AI tools', 'Rapid exploration', 'Experimentation'],
  },
  {
    label: 'Stay open',
    before: "Don't get too attached to the ",
    mark: 'first idea',
    after: '.',
    tags: ['Feedback', 'Collaboration', 'Iteration'],
  },
]

function Approach() {
  return (
    <Section spacing="md" className="approach">
      <Container>
        <Reveal>
          <header className="approach__header">
            <span className="ds-text-label approach__eyebrow">A little about my approach</span>
            <h2 className="ds-text-h2 approach__title">Things I&apos;ve learned along the way.</h2>
          </header>
        </Reveal>

        <ol className="approach__list">
          {LESSONS.map((lesson, index) => (
            <Reveal as="li" key={lesson.label} delay={index * 120} className="approach__item">
              <div className="approach__index">
                <span className="approach__number" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="ds-text-label approach__label">{lesson.label}</span>
              </div>

              <div className="approach__body">
                <p className="approach__statement">
                  {lesson.before}
                  <span className="approach__mark">{lesson.mark}</span>
                  {lesson.after}
                </p>
                <ul className="approach__tags" aria-label="Related themes">
                  {lesson.tags.map((tag) => (
                    <li key={tag} className="ds-text-caption approach__tag">
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </ol>
      </Container>
    </Section>
  )
}

export default Approach
