import useSpotlight from '../useSpotlight.js'
import './Button.css'

/**
 * variant: 'primary' | 'secondary' | 'ghost'
 * size: 'sm' | 'md' | 'lg'
 * Renders a <button>, or an <a> when href is provided.
 */
function Button({
  children,
  variant = 'primary',
  size = 'md',
  disabled = false,
  href,
  type = 'button',
  className = '',
  ...rest
}) {
  const spotlight = useSpotlight()
  const classes = `ds-btn ds-btn--${variant} ds-btn--${size} ds-spotlight ${className}`

  if (href && !disabled) {
    return (
      <a ref={spotlight.ref} onMouseMove={spotlight.onMouseMove} href={href} className={classes} {...rest}>
        <span className="ds-spotlight__content">{children}</span>
      </a>
    )
  }

  return (
    <button
      ref={spotlight.ref}
      onMouseMove={spotlight.onMouseMove}
      type={type}
      className={classes}
      disabled={disabled}
      {...rest}
    >
      <span className="ds-spotlight__content">{children}</span>
    </button>
  )
}

export default Button
