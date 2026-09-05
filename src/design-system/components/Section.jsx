import './Section.css'

/**
 * Controls consistent vertical spacing between major page sections.
 * Intentionally has no horizontal padding of its own — it's full-width
 * by default so a visual (e.g. ImageFrame) placed directly inside can
 * bleed edge-to-edge. Nest a Container inside when a section needs
 * constrained/narrative content instead.
 * spacing: 'sm' | 'md' | 'lg'
 * background: 'default' | 'surface' | 'inverse'
 */
function Section({
  children,
  spacing = 'md',
  background = 'default',
  as: As = 'section',
  className = '',
  ...rest
}) {
  return (
    <As
      className={`ds-section ds-section--spacing-${spacing} ds-section--bg-${background} ${className}`}
      {...rest}
    >
      {children}
    </As>
  )
}

export default Section
