import { NavLink } from 'react-router-dom'
import { Container } from '../design-system'
import './Navbar.css'

// Placeholder labels — swap in real name/routes once page content exists.
const NAV_LINKS = [
  { to: '/work', label: 'Work' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

function Navbar() {
  return (
    <header className="site-navbar">
      <Container size="wide">
        <div className="site-navbar__bar">
          <NavLink to="/" end className="site-navbar__brand ds-text-nav">
            Your Name
          </NavLink>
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
        </div>
      </Container>
    </header>
  )
}

export default Navbar
