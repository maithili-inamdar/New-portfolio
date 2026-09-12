import { useRef } from 'react'
import { Grid, GridItem, ImageFrame, TextLink, Badge } from '../../design-system'
import './ProjectShowcase.css'

/**
 * One project entry in Selected Work.
 * layout: 'featured' (full-width info, large visual underneath - for
 *   the project that should read as the most substantial) | 'compact'
 *   (side-by-side split, smaller footprint)
 */
function ProjectShowcase({ layout, number, name, category, title, description, tags, ctaLabel, href, image }) {
  const cardRef = useRef(null)

  function handleMouseMove(event) {
    const card = cardRef.current
    if (!card) return
    const rect = card.getBoundingClientRect()
    card.style.setProperty('--spot-x', `${event.clientX - rect.left}px`)
    card.style.setProperty('--spot-y', `${event.clientY - rect.top}px`)
  }

  const info = (
    <div className="project-showcase__info">
      <p className="ds-text-label project-showcase__label">
        <span className="project-showcase__number">{number}</span> / {name}
      </p>
      <p className="ds-text-caption">{category}</p>
      <h3 className="ds-text-h3 project-showcase__title">{title}</h3>
      <p className="ds-text-body project-showcase__description">{description}</p>
      <ul className="project-showcase__tags" aria-label={`${name} skills`}>
        {tags.map((tag) => (
          <li key={tag}>
            <Badge variant="outline">{tag}</Badge>
          </li>
        ))}
      </ul>
      <TextLink href={href} className="project-showcase__cta">
        {ctaLabel}
      </TextLink>
    </div>
  )

  const visual = (
    <ImageFrame
      ratio={layout === 'featured' ? '4:3' : '8:4'}
      radius="lg"
      fit="cover"
      src={image.src}
      alt={image.alt}
      caption={!image.src ? `${name} visual - coming soon` : undefined}
      className="project-showcase__image"
    />
  )

  if (layout === 'compact') {
    return (
      <article ref={cardRef} onMouseMove={handleMouseMove} className="project-showcase project-showcase--compact">
        <Grid columns={12} gap="lg" className="project-showcase__grid">
          <GridItem span={6}>{info}</GridItem>
          <GridItem span={6}>{visual}</GridItem>
        </Grid>
      </article>
    )
  }

  return (
    <article ref={cardRef} onMouseMove={handleMouseMove} className="project-showcase project-showcase--featured">
      {info}
      <div className="project-showcase__visual-wrap">{visual}</div>
    </article>
  )
}

export default ProjectShowcase
