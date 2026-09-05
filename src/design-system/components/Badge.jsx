import './Badge.css'

/**
 * Small categorical label, e.g. project type or discipline.
 * variant: 'default' | 'accent' | 'outline'
 */
function Badge({ children, variant = 'default', className = '', ...rest }) {
  return (
    <span className={`ds-badge ds-badge--${variant} ${className}`} {...rest}>
      {children}
    </span>
  )
}

export default Badge
