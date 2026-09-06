import './Container.css'

/**
 * Controls max content width and responsive horizontal padding.
 * size: 'default' (standard content) | 'narrow' (reading-width text)
 *   | 'wide' (breakout visuals, wider than body content)
 *   | 'full' (no max-width or padding - true edge-to-edge)
 */
function Container({ children, size = 'default', as: As = 'div', className = '', ...rest }) {
  return (
    <As className={`ds-container ds-container--${size} ${className}`} {...rest}>
      {children}
    </As>
  )
}

export default Container
