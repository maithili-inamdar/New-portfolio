import './IconButton.css'

/**
 * Compact icon-only action, e.g. menu toggle or nav arrow.
 * label is required and becomes the accessible name (aria-label).
 * variant: 'default' | 'ghost'
 * size: 'sm' | 'md'
 */
function IconButton({
  icon,
  label,
  onClick,
  variant = 'default',
  size = 'md',
  disabled = false,
  type = 'button',
  className = '',
  ...rest
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      data-tooltip={label}
      className={`ds-icon-btn ds-icon-btn--${variant} ds-icon-btn--${size} ds-tooltip ${className}`}
      {...rest}
    >
      {icon}
    </button>
  )
}

export default IconButton
