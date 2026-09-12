import useSpotlight from '../useSpotlight.js'
import './Card.css'

/**
 * Flexible base card. Compose it with any content (project cards,
 * info blocks, etc.).
 * padding: 'sm' | 'md' | 'lg'
 * interactive: adds hover/focus affordance for clickable cards
 */
function Card({
  children,
  padding = 'md',
  interactive = false,
  as: As = 'div',
  className = '',
  ...rest
}) {
  const spotlight = useSpotlight()
  const interactiveProps = interactive
    ? { ref: spotlight.ref, onMouseMove: spotlight.onMouseMove }
    : {}

  return (
    <As
      className={`ds-card ds-card--padding-${padding} ${
        interactive ? 'ds-card--interactive ds-spotlight' : ''
      } ${className}`}
      {...interactiveProps}
      {...rest}
    >
      {children}
    </As>
  )
}

export default Card
