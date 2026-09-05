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
  const classes = `ds-btn ds-btn--${variant} ds-btn--${size} ${className}`

  if (href && !disabled) {
    return (
      <a href={href} className={classes} {...rest}>
        {children}
      </a>
    )
  }

  return (
    <button type={type} className={classes} disabled={disabled} {...rest}>
      {children}
    </button>
  )
}

export default Button
