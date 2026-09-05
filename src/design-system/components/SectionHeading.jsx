import './SectionHeading.css'

/**
 * Heading block for a Section. All parts are optional.
 * eyebrow: small label shown above the heading
 * heading: the main heading text
 * description: supporting paragraph below the heading
 * align: 'left' | 'center'
 * level: heading tag to render, 'h2' by default
 */
function SectionHeading({
  eyebrow,
  heading,
  description,
  align = 'left',
  level: HeadingTag = 'h2',
  className = '',
  ...rest
}) {
  return (
    <div className={`ds-section-heading ds-section-heading--${align} ${className}`} {...rest}>
      {eyebrow && <span className="ds-section-heading__eyebrow ds-text-label">{eyebrow}</span>}
      {heading && <HeadingTag className="ds-section-heading__title ds-text-h2">{heading}</HeadingTag>}
      {description && (
        <p className="ds-section-heading__description ds-text-body-large">{description}</p>
      )}
    </div>
  )
}

export default SectionHeading
