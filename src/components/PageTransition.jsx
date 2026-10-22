import { useEffect, useState } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'

// Keep in sync with --page-exit-duration in styles/animations.css.
const EXIT_DURATION = 180

const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Animates route changes instead of swapping pages instantly: the
 * current page fades/slides out under a soft accent-tinted wipe, then
 * the new page fades in as the wipe clears (see animations.css).
 * The router location moves immediately, so this holds on to the
 * previous one until the exit finishes. Children is a render function
 * receiving that displayed location - pass it to <Routes location>.
 * Skips the exit entirely when the user prefers reduced motion.
 */
function PageTransition({ children }) {
  const location = useLocation()
  const navigationType = useNavigationType()
  const [displayLocation, setDisplayLocation] = useState(location)
  // 'idle' | 'exit' (old page leaving) | 'enter' (new page arriving)
  const [stage, setStage] = useState('idle')

  useEffect(() => {
    if (location.pathname === displayLocation.pathname) {
      // Same page (hash/search change), or the user navigated back to
      // the page that was mid-exit: bring it straight back in.
      if (location !== displayLocation) setDisplayLocation(location)
      setStage((current) => (current === 'exit' ? 'enter' : current))
      return undefined
    }

    const swap = () => {
      // Back/forward keeps the browser's restored scroll position.
      if (navigationType !== 'POP' && !location.hash) {
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
      }
      setDisplayLocation(location)
      setStage((current) => (current === 'exit' ? 'enter' : current))
      // Cross-page hash links (e.g. "/#work"): the browser can't jump to the
      // anchor itself because the target page mounts after navigation.
      if (location.hash) {
        // Two frames: wait for the new page to commit before looking for it.
        requestAnimationFrame(() =>
          requestAnimationFrame(() => {
            document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' })
          })
        )
      }
    }

    if (prefersReducedMotion()) {
      swap()
      return undefined
    }

    setStage('exit')
    const timer = setTimeout(swap, EXIT_DURATION)
    return () => clearTimeout(timer)
  }, [location, displayLocation, navigationType])

  const handleWipeEnd = () => {
    if (stage === 'enter') setStage('idle')
  }

  return (
    <>
      <div
        key={displayLocation.pathname}
        className={`page-transition ${stage === 'exit' ? 'page-transition--exit' : ''}`}
      >
        {children(displayLocation)}
      </div>
      {stage !== 'idle' && (
        <div className={`page-wipe page-wipe--${stage}`} aria-hidden="true">
          <div className="page-wipe__panel" onAnimationEnd={handleWipeEnd} />
        </div>
      )}
    </>
  )
}

export default PageTransition
