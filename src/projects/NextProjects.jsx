import { Link } from 'react-router-dom'
import { Section, Container, ImageFrame } from '../design-system'
import { projects } from '../components/home/workContent.js'
import Reveal from '../components/Reveal.jsx'
import './NextProjects.css'

/**
 * Shown at the end of every case study - the two other projects the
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
              <Link to={project.href} className="next-projects__card">
                <ImageFrame
                  ratio="16:9"
                  src={project.image.src}
                  alt={project.image.alt}
                  className="next-projects__image"
                />
                <div className="next-projects__meta">
                  <div>
                    <span className="ds-text-caption next-projects__category">{project.category}</span>
                    <h3 className="ds-text-h4 next-projects__title">{project.heading}</h3>
                  </div>
                  <span className="next-projects__arrow" aria-hidden="true">
                    →
                  </span>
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
