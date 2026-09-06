import { useCallback, useEffect, useState } from 'react'

const STORAGE_KEY = 'ds-theme'

function readInitialTheme() {
  if (typeof document === 'undefined') return 'dark'
  return document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark'
}

/**
 * Reads/writes the site's light/dark theme. The <html> element's
 * data-theme attribute is the source of truth (set synchronously in
 * index.html before paint to avoid a flash); this hook just syncs
 * React state with it and persists changes to localStorage. Defaults
 * to dark when nothing has been chosen yet.
 */
function useTheme() {
  const [theme, setTheme] = useState(readInitialTheme)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    try {
      window.localStorage.setItem(STORAGE_KEY, theme)
    } catch {
      // Storage unavailable (e.g. private browsing) - theme still works for this session.
    }
  }, [theme])

  const toggleTheme = useCallback(() => {
    setTheme((current) => (current === 'dark' ? 'light' : 'dark'))
  }, [])

  return { theme, toggleTheme }
}

export default useTheme
