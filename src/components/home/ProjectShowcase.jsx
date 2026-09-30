import { Link } from 'react-router-dom'
import { ImageFrame } from '../../design-system'
import './ProjectShowcase.css'

/**
 * One project entry in Selected Work. The whole card is a link to the
 * case study - kept intentionally minimal: image, name, domain, and a
 * one-line description.
 *
 * The cursor-tracking glow is driven from outside (SelectedWork sets
 * --spot-x/--spot-y/--spot-opacity on the DOM node via `cardRef`) so
 * cards near the pointer can light up together, not just the one
 * directly underneath it.
 */
function ProjectShowcase({ heading, category, description, href, image, cardRef }) {
  return (
    <Link ref={cardRef} to={href} className="project-showcase" data-cursor="view">
      <div className="project-showcase__visual-wrap">
        <ImageFrame
          ratio="16:9"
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
