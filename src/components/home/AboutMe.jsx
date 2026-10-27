import { Link } from 'react-router-dom'
import { Container, Section, SectionHeading } from '../../design-system'
import Reveal from '../Reveal.jsx'
import './AboutMe.css'

// embedded: render just the block (no Section/Container) so it can sit
// inside another section, e.g. the footer.
function AboutMe({ embedded = false }) {
  const content = (
    <Reveal>
      <div className={`about-me__inner${embedded ? ' about-me__inner--start' : ''}`}>
        <SectionHeading align={embedded ? 'left' : 'center'} heading="Hi, I am Maithili" />

        <div className="about-me__text">
          <p className="ds-text-body-large">
            I find inspiration in everyday life - how people interact, the problems they solve,
            and the little things we often overlook. That curiosity is what drew me to design.
          </p>
          <p className="ds-text-body-large">
            Working across healthcare, enterprise platforms, and business tools has taught me to
            look beyond the interface, understand the people behind the workflows, and turn
            complexity into experiences that feel clear and intuitive.
          </p>
        </div>

        <Link to="/about" className="ds-btn ds-btn--secondary ds-btn--md about-me__button">
          More about me <span aria-hidden="true">&#8599;</span>
        </Link>
      </div>
    </Reveal>
  )

  if (embedded) return content

  return (
    <Section spacing="md" className="about-me">
      <Container>{content}</Container>
    </Section>
  )
}

export default AboutMe
