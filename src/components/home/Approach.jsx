import { Container, Section } from '../../design-system'
import Reveal from '../Reveal.jsx'
import './Approach.css'

// Each statement can carry one highlighted phrase, drawn in like a
// highlighter pen as the journey scrolls into view.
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

        <Reveal className="approach__journey">
          {/* One continuous path that runs through all three stops. */}
          <svg
            className="approach__path-svg"
            viewBox="0 0 1000 180"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="approach-path-fade" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="var(--ds-color-accent)" stopOpacity="0" />
                <stop offset="0.14" stopColor="var(--ds-color-accent)" stopOpacity="0.9" />
                <stop offset="0.9" stopColor="var(--ds-color-accent)" stopOpacity="0.9" />
                <stop offset="1" stopColor="var(--ds-color-accent)" stopOpacity="0.4" />
              </linearGradient>
            </defs>
            <path
              className="approach__path"
              d="M 0,150 C 60,150 110,120 166.7,120 S 420,70 500,70 S 760,20 833.3,20 S 940,12 1000,8"
              pathLength="1"
              fill="none"
              stroke="url(#approach-path-fade)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray="1"
            />
          </svg>

          <ol className="approach__list">
            {LESSONS.map((lesson, index) => (
              <li key={lesson.label} className="approach__item" style={{ '--i': index }}>
                <span className="approach__node" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>

                <div className="approach__card">
                  <span className="ds-text-label approach__label">{lesson.label}</span>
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
              </li>
            ))}
          </ol>
        </Reveal>
      </Container>
    </Section>
  )
}

export default Approach
