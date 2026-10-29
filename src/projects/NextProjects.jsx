import { Link } from 'react-router-dom'
import { Section, Container } from '../design-system'
import { projects } from '../components/home/workContent.js'
import Reveal from '../components/Reveal.jsx'
import './NextProjects.css'

/**
 * Shown at the end of every case study - the other projects the
 * visitor can view next, so no one lands on a dead end.
 * currentId: id of the project currently being viewed (excluded from
 *   the list, e.g. 'envera')
 */
function NextProjects({ currentId }) {
  const upNext = projects.filter((project) => project.id !== currentId)

  if (upNext.length === 0) return null

  return (
    <Section spacing="sm" className="next-projects">
      <Container size="wide">
        <span className="ds-text-label next-projects__eyebrow">NEXT UP</span>
        <div className="next-projects__grid">
          {upNext.map((project, index) => (
            <Reveal key={project.id} delay={index * 80}>
              <Link
                to={project.href}
                className={`next-projects__card${project.tint ? ' is-tinted' : ''}`}
                style={project.tint ? { '--cover-tint': project.tint } : undefined}
              >
                <img
                  className="next-projects__bg"
                  src={project.image.src}
                  alt=""
                  loading="lazy"
                  decoding="async"
                />
                <span className="next-projects__arrow" aria-hidden="true">
                  →
                </span>
                <div className="next-projects__meta">
                  <h3 className="ds-text-h4 next-projects__title">{project.heading}</h3>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  )
}

export default NextProjects
