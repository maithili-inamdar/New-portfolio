import { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { Container, Button, IconButton, ThemeToggle, Badge, useSpotlight } from '../design-system'
import './Navbar.css'

// Placeholder labels - swap in real name/routes once page content exists.
const NAV_LINKS = [
  { to: '/resume', label: 'Resume' },
  { to: '/about', label: 'About' },
]

const RESUME_HREF = '/Resume/Maithili Inamdar- resume.pdf'

function SpotlightNavLink({ className, children, ...rest }) {
  const spotlight = useSpotlight()

  return (
    <NavLink
      ref={spotlight.ref}
      onMouseMove={spotlight.onMouseMove}
      className={(state) => `ds-spotlight ${typeof className === 'function' ? className(state) : className}`}
      {...rest}
    >
      <span className="ds-spotlight__content">{children}</span>
    </NavLink>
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

  return (
    <header className="site-navbar">
      <Container size="wide">
        <div className="site-navbar__bar">
          <div className="site-navbar__brand-group">
            <SpotlightNavLink to="/" end className="site-navbar__brand ds-text-nav" onClick={closeMenu}>
              Maithili
            </SpotlightNavLink>
          </div>

          <nav className="site-navbar__links" aria-label="Primary">
            {NAV_LINKS.map((link) => (
              <SpotlightNavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `site-navbar__link ds-text-nav ${isActive ? 'site-navbar__link--active' : ''}`
                }
              >
                {link.label}
              </SpotlightNavLink>
            ))}
          </nav>

          <div className="site-navbar__actions">
            <Badge variant="accent" className="site-navbar__status">
              Open to Work
            </Badge>

            <Button href={RESUME_HREF} download variant="secondary" size="sm" className="site-navbar__resume">
              Download Resume
            </Button>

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

        {menuOpen && (
          <nav id="site-navbar-mobile-panel" className="site-navbar__mobile-panel" aria-label="Primary">
            {NAV_LINKS.map((link) => (
              <SpotlightNavLink
                key={link.to}
                to={link.to}
                onClick={closeMenu}
                className={({ isActive }) =>
                  `site-navbar__mobile-link ds-text-nav ${isActive ? 'site-navbar__mobile-link--active' : ''}`
                }
              >
                {link.label}
              </SpotlightNavLink>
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
