import { Link } from 'react-router-dom'
import './TextLink.css'

/**
 * Standard inline/text link. Set external to show an indicator and
 * open the link safely in a new tab. Internal links (href starting
 * with "/") render as a router Link so navigation happens client-side
 * instead of a full page request the static host may not know how to
 * serve.
 */
function TextLink({ children, href, external = false, className = '', ...rest }) {
  const content = (
    <>
      {children}
      {external && (
        <span className="ds-text-link__icon" aria-hidden="true">
          ↗
        </span>
      )}
      {external && <span className="ds-sr-only"> (opens in a new tab)</span>}
    </>
  )

  if (!external && href?.startsWith('/')) {
    return (
      <Link to={href} className={`ds-text-link ${className}`} {...rest}>
        {content}
      </Link>
    )
  }

  const externalProps = external
    ? { target: '_blank', rel: 'noopener noreferrer' }
    : {}

  return (
    <a href={href} className={`ds-text-link ${className}`} {...externalProps} {...rest}>
      {content}
    </a>
  )
}

export default TextLink
