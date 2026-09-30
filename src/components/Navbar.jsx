import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { Container, Button, IconButton, ThemeToggle, Badge } from '../design-system'
import './Navbar.css'

// Placeholder labels - swap in real name/routes once page content exists.
const NAV_LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/resume', label: 'Resume' },
  { to: '/about', label: 'About' },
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
