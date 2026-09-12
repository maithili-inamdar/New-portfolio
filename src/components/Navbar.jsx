import { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { Container, Button, IconButton, ThemeToggle, Badge } from '../design-system'
import './Navbar.css'

// Placeholder labels - swap in real name/routes once page content exists.
const NAV_LINKS = [
  { to: '/work', label: 'Work' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
  { to: '/resume', label: 'Resume' },
]

const RESUME_HREF = '/Resume/Maithili Inamdar- resume.pdf'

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
            <NavLink to="/" end className="site-navbar__brand ds-text-nav" onClick={closeMenu}>
              Maithili
            </NavLink>
          </div>

          <nav className="site-navbar__links" aria-label="Primary">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `site-navbar__link ds-text-nav ${isActive ? 'site-navbar__link--active' : ''}`
                }
              >
                {link.label}
              </NavLink>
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
              <NavLink
                key={link.to}
                to={link.to}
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
