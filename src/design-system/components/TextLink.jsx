import './TextLink.css'

/**
 * Standard inline/text link. Set external to show an indicator and
 * open the link safely in a new tab.
 */
function TextLink({ children, href, external = false, className = '', ...rest }) {
  const externalProps = external
    ? { target: '_blank', rel: 'noopener noreferrer' }
    : {}

  return (
    <a href={href} className={`ds-text-link ${className}`} {...externalProps} {...rest}>
      {children}
      {external && (
        <span className="ds-text-link__icon" aria-hidden="true">
          ↗
        </span>
      )}
      {external && <span className="ds-sr-only"> (opens in a new tab)</span>}
    </a>
  )
}

export default TextLink
