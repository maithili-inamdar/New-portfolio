import { Link } from 'react-router-dom'
import { Section, Container, SectionHeading, ImageFrame } from '../design-system'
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
    <Section spacing="lg" className="next-projects">
      <Container size="wide">
        <SectionHeading eyebrow="NEXT UP" heading="More projects to explore" />
        <div className="next-projects__grid">
          {upNext.map((project, index) => (
            <Reveal key={project.id} delay={index * 80}>
              <Link to={project.href} className="next-projects__card">
                <ImageFrame
                  ratio="4:3"
                  src={project.image.src}
                  alt={project.image.alt}
                  className="next-projects__image"
                />
                <span className="ds-text-label next-projects__category">{project.category}</span>
                <h3 className="ds-text-h4 next-projects__title">{project.heading}</h3>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  )
}

export default NextProjects
