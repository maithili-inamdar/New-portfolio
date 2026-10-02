import { useEffect, useRef, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { Container, Button, ThemeToggle, Badge } from '../design-system'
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
  download: (
    <>
      <path d="M12 4v11" />
      <path d="m7 10 5 5 5-5" />
      <path d="M5 20h14" />
    </>
  ),
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
}

function NavIcon({ name, size = 16 }) {
  return (
    <svg
      className={`site-navbar__icon site-navbar__icon--${name}`}
      viewBox="0 0 24 24"
      width={size}
      height={size}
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

// Marker scribbles drawn over each link on hover (and kept on the
// active page), echoing the handwritten logo. Drawn in a 100x40 box
// stretched over the link; pathLength=1 lets CSS draw any of them.
const DOODLE_PATHS = {
  home: 'M18 8 C45 -2 92 2 96 18 C99 32 60 40 30 37 C6 35 0 22 10 12 C18 5 40 3 54 5',
  resume: 'M6 33 C30 29 70 29 95 31 M16 38 C40 35 64 35 84 37',
  about: 'M4 34 q6 -6 12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0',
}

function Doodle({ name }) {
  return (
    <svg className="site-navbar__doodle" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true">
      <path d={DOODLE_PATHS[name]} pathLength="1" />
    </svg>
  )
}

function Navbar() {
  // Download button: arrow drops, label flips to a confirmation, confetti pops.
  const [downloaded, setDownloaded] = useState(false)
  const resetTimer = useRef(null)

  useEffect(() => () => clearTimeout(resetTimer.current), [])

  // Mobile tab bar: tuck away while scrolling down to read, return on
  // any scroll up (or near the top) so navigation is one flick away.
  const [tabbarHidden, setTabbarHidden] = useState(false)

  useEffect(() => {
    let lastY = window.scrollY
    const handleScroll = () => {
      const y = window.scrollY
      if (y < 80) setTabbarHidden(false)
      else if (y > lastY + 8) setTabbarHidden(true)
      else if (y < lastY - 8) setTabbarHidden(false)
      else return
      lastY = y
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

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
            <NavLink to="/" end className="site-navbar__brand ds-text-nav">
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
            <nav className="site-navbar__links" aria-label="Primary">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.end}
                  className={({ isActive }) =>
                    `site-navbar__link ds-text-nav ${isActive ? 'site-navbar__link--active' : ''}`
                  }
                >
                  <NavIcon name={link.icon} />
                  {link.label}
                  <Doodle name={link.icon} />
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
            </div>
          </div>
        </div>
      </Container>

      {/* Mobile: an always-visible bottom tab bar instead of a hidden
          menu, so the pages are discoverable and within thumb reach. */}
      <nav className={`site-tabbar ${tabbarHidden ? 'site-tabbar--hidden' : ''}`} aria-label="Primary">
        {NAV_LINKS.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.end}
            className={({ isActive }) => `site-tabbar__tab ${isActive ? 'site-tabbar__tab--active' : ''}`}
          >
            <NavIcon name={link.icon} size={20} />
            <span className="site-tabbar__label">{link.label}</span>
          </NavLink>
        ))}
        <a
          href={RESUME_HREF}
          download
          onClick={handleDownload}
          className={`site-tabbar__tab ${downloaded ? 'site-tabbar__tab--done' : ''}`}
        >
          <NavIcon name={downloaded ? 'check' : 'download'} size={20} />
          <span className="site-tabbar__label" aria-live="polite">
            {downloaded ? 'Saved!' : 'CV'}
          </span>
        </a>
      </nav>
    </header>
  )
}

export default Navbar
