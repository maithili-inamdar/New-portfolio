import IconButton from './IconButton.jsx'
import useTheme from '../useTheme.js'

/**
 * Light/dark mode switch. A thin wrapper around IconButton - no new
 * button styling, just the theme-reading/writing behavior.
 */
function ThemeToggle({ className = '', ...rest }) {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <IconButton
      icon={isDark ? '☀' : '☾'}
      label="Dark mode"
      role="switch"
      aria-checked={isDark}
      onClick={toggleTheme}
      className={className}
      {...rest}
    />
  )
}

export default ThemeToggle
