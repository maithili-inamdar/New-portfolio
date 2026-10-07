import { flushSync } from 'react-dom'
import IconButton from './IconButton.jsx'
import useTheme from '../useTheme.js'
import './ThemeToggle.css'

// Solid (filled) icons so the toggle reads clearly at small sizes.
const MoonIcon = (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
    <path d="M20.5 14.6A8.5 8.5 0 0 1 9.4 3.5a.6.6 0 0 0-.8-.7A9.5 9.5 0 1 0 21.2 15.4a.6.6 0 0 0-.7-.8Z" />
  </svg>
)

const SunIcon = (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
    <circle cx="12" cy="12" r="4.5" />
    <g stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </g>
  </svg>
)

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/**
 * Light/dark mode switch. A thin wrapper around IconButton - no new
 * button styling, just the theme-reading/writing behavior. Where the
 * View Transitions API exists, the new theme spreads out from the
 * button as a growing circle.
 */
function ThemeToggle({ className = '', ...rest }) {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'

  function handleClick(event) {
    if (!document.startViewTransition || prefersReducedMotion()) {
      toggleTheme()
      return
    }

    const rect = event.currentTarget.getBoundingClientRect()
    const x = rect.left + rect.width / 2
    const y = rect.top + rect.height / 2
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y))

    const transition = document.startViewTransition(() => {
      // Set the attribute directly so the snapshot sees the new theme
      // before useTheme's effect runs.
      document.documentElement.setAttribute('data-theme', isDark ? 'light' : 'dark')
      flushSync(toggleTheme)
    })

    transition.ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 550, easing: 'cubic-bezier(0.4, 0, 0.2, 1)', pseudoElement: '::view-transition-new(root)' }
      )
    })
  }

  return (
    <IconButton
      icon={
        <span key={theme} className="ds-theme-toggle__icon" aria-hidden="true">
          {isDark ? SunIcon : MoonIcon}
        </span>
      }
      label="Dark mode"
      role="switch"
      aria-checked={isDark}
      onClick={handleClick}
      className={`ds-theme-toggle ${className}`}
      {...rest}
    />
  )
}

export default ThemeToggle
