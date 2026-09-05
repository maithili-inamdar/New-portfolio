import './Divider.css'

/**
 * Simple visual divider.
 * orientation: 'horizontal' | 'vertical'
 */
function Divider({ orientation = 'horizontal', className = '', ...rest }) {
  return (
    <hr
      className={`ds-divider ds-divider--${orientation} ${className}`}
      aria-orientation={orientation}
      {...rest}
    />
  )
}

export default Divider
