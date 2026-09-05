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
  return (
    <As
      className={`ds-card ds-card--padding-${padding} ${interactive ? 'ds-card--interactive' : ''} ${className}`}
      {...rest}
    >
      {children}
    </As>
  )
}

export default Card
