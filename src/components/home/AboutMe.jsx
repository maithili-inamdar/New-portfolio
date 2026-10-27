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
        <SectionHeading align={embedded ? 'left' : 'center'} heading="Hi, I'm Maithili." />

        <div className="about-me__text">
          <p className="ds-text-body-large">
            I find inspiration in everyday interactions, the problems people solve, and the little
            things we often overlook. That curiosity drew me to design.
          </p>
          <p className="ds-text-body-large">
            Working across healthcare, enterprise platforms, and business tools has taught me to
            look beyond screens and turn complex workflows into clearer, more intuitive experiences.
          </p>
        </div>

        <Link to="/about" className="ds-btn ds-btn--secondary ds-btn--md about-me__button">
          More about me
          <span aria-hidden="true">&#8599;</span>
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
