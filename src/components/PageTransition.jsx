import { useLocation } from 'react-router-dom'

/**
 * Re-keys its children by route so each navigation re-mounts the page
 * content, replaying the fade-in animation defined in animations.css.
 */
function PageTransition({ children }) {
  const location = useLocation()

  return (
    <div key={location.pathname} className="page-transition">
      {children}
    </div>
  )
}

export default PageTransition
