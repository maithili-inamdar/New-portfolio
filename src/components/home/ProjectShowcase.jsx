import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { ImageFrame } from '../../design-system'
import './ProjectShowcase.css'

/**
 * One project entry in Selected Work. The whole card is a link to the
 * case study - kept intentionally minimal: image, name, domain, and a
 * one-line description.
 */
function ProjectShowcase({ heading, category, description, href, image }) {
  const cardRef = useRef(null)

  function handleMouseMove(event) {
    const card = cardRef.current
    if (!card) return
    const rect = card.getBoundingClientRect()
    card.style.setProperty('--spot-x', `${event.clientX - rect.left}px`)
    card.style.setProperty('--spot-y', `${event.clientY - rect.top}px`)
  }

  return (
    <Link ref={cardRef} onMouseMove={handleMouseMove} to={href} className="project-showcase">
      <div className="project-showcase__visual-wrap">
        <ImageFrame
          ratio="4:3"
          radius="lg"
          fit="cover"
          src={image.src}
          alt={image.alt}
          caption={!image.src ? `${heading} visual - coming soon` : undefined}
          className="project-showcase__image"
        />
      </div>

      <div className="project-showcase__info">
        <div className="project-showcase__header-row">
          <h3 className="ds-text-h4 project-showcase__title">{heading}</h3>
          <span className="ds-text-label project-showcase__category">{category}</span>
        </div>
        <p className="ds-text-body-small project-showcase__description">{description}</p>
      </div>
    </Link>
  )
}

export default ProjectShowcase
