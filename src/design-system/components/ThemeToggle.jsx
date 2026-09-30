import { flushSync } from 'react-dom'
import IconButton from './IconButton.jsx'
import useTheme from '../useTheme.js'
import './ThemeToggle.css'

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
          {isDark ? '☀' : '☾'}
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
