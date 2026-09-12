import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ImageFrame } from '../../design-system'
import './ProjectShowcase.css'

// How quickly the glow catches up to the cursor each frame - lower is
// laggier/smoother, higher snaps closer to instant tracking.
const EASE = 0.15

/**
 * One project entry in Selected Work. The whole card is a link to the
 * case study - kept intentionally minimal: image, name, domain, and a
 * one-line description.
 */
function ProjectShowcase({ heading, category, description, href, image }) {
  const cardRef = useRef(null)
  const target = useRef({ x: 0, y: 0 })
  const current = useRef({ x: 0, y: 0 })
  const rafId = useRef(null)

  useEffect(() => () => {
    if (rafId.current) cancelAnimationFrame(rafId.current)
  }, [])

  function tick() {
    const card = cardRef.current
    if (!card) return
    current.current.x += (target.current.x - current.current.x) * EASE
    current.current.y += (target.current.y - current.current.y) * EASE
    card.style.setProperty('--spot-x', `${current.current.x}px`)
    card.style.setProperty('--spot-y', `${current.current.y}px`)
    rafId.current = requestAnimationFrame(tick)
  }

  function pointFromEvent(event) {
    const rect = cardRef.current.getBoundingClientRect()
    return { x: event.clientX - rect.left, y: event.clientY - rect.top }
  }

  function handleMouseEnter(event) {
    const point = pointFromEvent(event)
    target.current = point
    current.current = point
    if (!rafId.current) rafId.current = requestAnimationFrame(tick)
  }

  function handleMouseMove(event) {
    target.current = pointFromEvent(event)
  }

  function handleMouseLeave() {
    if (rafId.current) {
      cancelAnimationFrame(rafId.current)
      rafId.current = null
    }
  }

  return (
    <Link
      ref={cardRef}
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      to={href}
      className="project-showcase"
    >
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
