import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { Container, Button, IconButton, ThemeToggle, Badge } from '../design-system'
import './Navbar.css'

// Inline stroke icons (24px grid) so the navbar has no icon-library dependency.
const ICON_PATHS = {
  home: (
    <>
      <path d="M3 10.5 12 3l9 7.5" />
      <path d="M5 9.5V20a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9.5" />
    </>
  ),
  resume: (
    <>
      <path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z" />
      <path d="M14 3v5h5" />
      <path d="M9 13h6M9 17h4" />
    </>
  ),
  about: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21a8 8 0 0 1 16 0" />
    </>
  ),
}

function NavIcon({ name }) {
  return (
    <svg
      className={`site-navbar__icon site-navbar__icon--${name}`}
      viewBox="0 0 24 24"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {ICON_PATHS[name]}
    </svg>
  )
}

// Placeholder labels - swap in real name/routes once page content exists.
const NAV_LINKS = [
  { to: '/', label: 'Home', icon: 'home', end: true },
  { to: '/resume', label: 'Resume', icon: 'resume' },
  { to: '/about', label: 'About', icon: 'about' },
]

const RESUME_HREF = '/Resume/Maithili Inamdar- resume.pdf'

const BRAND_NAME = 'Maithili'

const CONTACT_HREF = 'mailto:maithili.inamdar00@gmail.com'

const CONFETTI_COUNT = 8

/** Label rendered twice so hover can roll the top copy out and the bottom copy in. */
function RollingLabel({ children }) {
  return (
    <span className="site-navbar__roll">
      <span className="site-navbar__roll-text">{children}</span>
      <span className="site-navbar__roll-text" aria-hidden="true">
        {children}
      </span>
    </span>
  )
}

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    if (!menuOpen) return undefined

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        document.querySelector('.site-navbar__toggle')?.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  // Sliding pill behind the desktop links: follows the hovered link,
  // and rests on the active one when the pointer leaves.
  const linksRef = useRef(null)
  const { pathname } = useLocation()
  const [pill, setPill] = useState(null)

  const moveToActive = useCallback(() => {
    const active = linksRef.current?.querySelector('.site-navbar__link--active')
    setPill(active ? { left: active.offsetLeft, width: active.offsetWidth } : null)
  }, [])

  useLayoutEffect(() => {
    moveToActive()
    window.addEventListener('resize', moveToActive)
    return () => window.removeEventListener('resize', moveToActive)
  }, [pathname, moveToActive])

  const moveToLink = (event) => {
    const link = event.currentTarget
    setPill({ left: link.offsetLeft, width: link.offsetWidth })
  }

  // Download button: arrow drops, label flips to a confirmation, confetti pops.
  const [downloaded, setDownloaded] = useState(false)
  const resetTimer = useRef(null)

  useEffect(() => () => clearTimeout(resetTimer.current), [])

  const handleDownload = () => {
    setDownloaded(true)
    clearTimeout(resetTimer.current)
    resetTimer.current = setTimeout(() => setDownloaded(false), 2200)
  }

  return (
    <header className="site-navbar">
      <Container size="wide">
        <div className="site-navbar__bar">
          <div className="site-navbar__brand-group">
            <NavLink to="/" end className="site-navbar__brand ds-text-nav" onClick={closeMenu}>
              {BRAND_NAME.split('').map((char, index) => (
                <span
                  key={`${char}-${index}`}
                  className="site-navbar__brand-letter"
                  style={{ '--letter-index': index }}
                >
                  {char}
                </span>
              ))}
            </NavLink>
          </div>

          <div className="site-navbar__right">
            <nav
              ref={linksRef}
              className="site-navbar__links"
              aria-label="Primary"
              onMouseLeave={moveToActive}
            >
              <span
                className={`site-navbar__pill ${pill ? 'site-navbar__pill--visible' : ''}`}
                style={pill ? { '--pill-left': `${pill.left}px`, '--pill-width': `${pill.width}px` } : undefined}
                aria-hidden="true"
              />
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.end}
                  onMouseEnter={moveToLink}
                  onFocus={moveToLink}
                  onBlur={moveToActive}
                  className={({ isActive }) =>
                    `site-navbar__link ds-text-nav ${isActive ? 'site-navbar__link--active' : ''}`
                  }
                >
                  <NavIcon name={link.icon} />
                  <RollingLabel>{link.label}</RollingLabel>
                </NavLink>
              ))}
            </nav>

            <div className="site-navbar__actions">
              <a href={CONTACT_HREF} className="site-navbar__status" aria-label="Open to work - say hello by email">
                <Badge variant="accent" className="site-navbar__status-badge">
                  <span className="site-navbar__status-dot" aria-hidden="true" />
                  <span className="site-navbar__status-swap" aria-hidden="true">
                    <span>Open to Work</span>
                    <span>Say hello 👋</span>
                  </span>
                </Badge>
              </a>

              <span className="site-navbar__resume">
                <Button
                  href={RESUME_HREF}
                  download
                  variant="secondary"
                  size="sm"
                  onClick={handleDownload}
                  className={`site-navbar__resume-btn ${downloaded ? 'site-navbar__resume-btn--done' : ''}`}
                >
                  <span className="site-navbar__resume-icon" aria-hidden="true">
                    {downloaded ? '✓' : '↓'}
                  </span>
                  <span aria-live="polite">{downloaded ? 'Resume saved!' : 'Download Resume'}</span>
                </Button>
                {downloaded && (
                  <span className="site-navbar__confetti" aria-hidden="true">
                    {Array.from({ length: CONFETTI_COUNT }, (_, index) => (
                      <span
                        key={index}
                        className="site-navbar__confetti-bit"
                        style={{ '--angle': `${(360 / CONFETTI_COUNT) * index}deg` }}
                      />
                    ))}
                  </span>
                )}
              </span>

              <ThemeToggle size="sm" />

              <IconButton
                icon={menuOpen ? '×' : '≡'}
                label={menuOpen ? 'Close menu' : 'Open menu'}
                size="sm"
                aria-expanded={menuOpen}
                aria-controls="site-navbar-mobile-panel"
                onClick={() => setMenuOpen((open) => !open)}
                className="site-navbar__toggle"
              />
            </div>
          </div>
        </div>

        {menuOpen && (
          <nav id="site-navbar-mobile-panel" className="site-navbar__mobile-panel" aria-label="Primary">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                onClick={closeMenu}
                className={({ isActive }) =>
                  `site-navbar__mobile-link ds-text-nav ${isActive ? 'site-navbar__mobile-link--active' : ''}`
                }
              >
                <NavIcon name={link.icon} />
                {link.label}
              </NavLink>
            ))}
            <Button href={RESUME_HREF} download variant="secondary" size="sm" onClick={closeMenu}>
              Download Resume
            </Button>
          </nav>
        )}
      </Container>
    </header>
  )
}

export default Navbar
