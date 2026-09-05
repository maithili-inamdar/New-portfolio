import { Container, Section, SectionHeading, Grid, GridItem, Card, Divider } from '../design-system'
import './Footer.css'

const RESUME_HREF = '/Resume/Maithili Inamdar- resume.pdf'

const CONTACT_LINKS = [
  {
    label: 'Email',
    value: 'maithili.inamdar00@gmail.com',
    href: 'mailto:maithili.inamdar00@gmail.com',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m4 7 8 6 8-6" />
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/maithiliinamdar',
    href: 'https://www.linkedin.com/in/maithiliinamdar/',
    external: true,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M6.94 8.5H3.56V20h3.38V8.5ZM5.25 3.5a1.96 1.96 0 1 0 0 3.92 1.96 1.96 0 0 0 0-3.92ZM20.44 20h-3.37v-5.6c0-1.34-.02-3.05-1.86-3.05-1.87 0-2.16 1.46-2.16 2.96V20H9.68V8.5h3.24v1.57h.05c.45-.86 1.56-1.77 3.22-1.77 3.44 0 4.25 2.27 4.25 5.22V20Z" />
      </svg>
    ),
  },
  {
    label: 'Instagram',
    value: '@the.casualcanvas',
    href: 'https://www.instagram.com/the.casualcanvas',
    external: true,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: 'Behance',
    value: 'behance.net/maithiliinamdar',
    href: 'https://www.behance.net/maithiliinamdar',
    external: true,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M4 6.5h5.2c1.9 0 3.1.9 3.1 2.6 0 1.1-.6 1.9-1.6 2.3 1.3.4 2.1 1.4 2.1 2.8 0 2-1.5 3.1-3.6 3.1H4V6.5Zm2.3 4.2h2.5c.9 0 1.5-.5 1.5-1.3s-.6-1.2-1.5-1.2H6.3v2.5Zm0 4.4h2.7c1 0 1.6-.5 1.6-1.4 0-.8-.6-1.3-1.6-1.3H6.3v2.7ZM15.9 8.7h4.3v1.1h-4.3V8.7ZM18 11.4c-2.1 0-3.6 1.5-3.6 3.7 0 2.3 1.4 3.7 3.7 3.7 1.6 0 2.8-.7 3.3-2h-1.9c-.3.5-.8.7-1.4.7-1 0-1.6-.6-1.7-1.6h5.1c.1-2.6-1.3-4.5-3.5-4.5Zm-1.6 3c.2-.9.7-1.4 1.6-1.4.9 0 1.4.5 1.5 1.4h-3.1Z" />
      </svg>
    ),
  },
  {
    label: 'Resume',
    value: 'View my resume',
    href: RESUME_HREF,
    download: true,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M7 3h7l4 4v14a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z" />
        <path d="M14 3v4h4M9 13h6M9 17h6" />
      </svg>
    ),
  },
]

const FOOTER_NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/work', label: 'Work' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

function ArrowIcon() {
  return (
    <svg width="40" height="24" viewBox="0 0 40 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M2 4c8 2 20 4 26 12" />
      <path d="M22 16l6 0 0-6" />
    </svg>
  )
}

function ScribbleIcon() {
  return (
    <svg width="24" height="40" viewBox="0 0 24 40" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M14 2 6 10" />
      <path d="M20 14 8 20" />
      <path d="M18 26 6 30" />
    </svg>
  )
}

function Footer() {
  const year = new Date().getFullYear()

  return (
    <Section as="footer" spacing="lg" background="surface" className="site-footer">
      <Container>
        <div className="site-footer__inner">
          <span className="site-footer__note site-footer__note--left" aria-hidden="true">
            <span className="site-footer__note-icon">
              <ArrowIcon />
            </span>
            {'Good design brings\npeople closer'}
          </span>

          <span className="site-footer__note site-footer__note--right" aria-hidden="true">
            <span className="site-footer__note-icon">
              <ScribbleIcon />
            </span>
            {"Let's build something\ngood"}
          </span>

          <SectionHeading
            className="site-footer__heading"
            align="center"
            eyebrow="Let's connect"
            heading="Have a project in mind or just want to say hello?"
            description="I'm always open to new opportunities, interesting conversations and collaborating on meaningful products."
          />

          <Grid columns={5} gap="md" className="site-footer__cards">
            {CONTACT_LINKS.map((link) => (
              <GridItem key={link.label} span={1}>
                <Card
                  as="a"
                  href={link.href}
                  download={link.download || undefined}
                  target={link.external ? '_blank' : undefined}
                  rel={link.external ? 'noopener noreferrer' : undefined}
                  padding="md"
                  interactive
                  className="site-footer__card"
                >
                  <span className="site-footer__card-icon">{link.icon}</span>
                  <span className="site-footer__card-body">
                    <span className="ds-text-label">{link.label}</span>
                    <span className="ds-text-body site-footer__card-value">{link.value}</span>
                  </span>
                  <span className="site-footer__card-arrow" aria-hidden="true">
                    ↗
                  </span>
                </Card>
              </GridItem>
            ))}
          </Grid>

          <Divider className="site-footer__divider" />

          <div className="site-footer__bottom">
            <div>
              <a href="/" className="site-footer__brand">
                Maithili
              </a>
              <p className="ds-text-body-small site-footer__tagline">
                Product Designer &middot; Building better digital experiences
              </p>
            </div>

            <nav className="site-footer__bottom-links" aria-label="Footer">
              {FOOTER_NAV_LINKS.map((link) => (
                <a key={link.to} href={link.to} className="ds-text-body-small">
                  {link.label}
                </a>
              ))}
            </nav>

            <p className="ds-text-caption">© {year} Maithili. All rights reserved.</p>
          </div>
        </div>
      </Container>
    </Section>
  )
}

export default Footer
