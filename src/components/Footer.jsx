import { Container, Section, Button, TextLink, Divider } from '../design-system'
import './Footer.css'

// Placeholder copy/links — replace once real contact details exist.
function Footer() {
  const year = new Date().getFullYear()

  return (
    <Section as="footer" spacing="sm" background="surface">
      <Container>
        <div className="site-footer__cta">
          <h2 className="ds-text-h2">Got a project in mind? Let's talk.</h2>
          <Button href="/contact" variant="primary" size="lg">
            Get in Touch
          </Button>
        </div>

        <Divider className="site-footer__divider" />

        <div className="site-footer__meta">
          <div>
            <p className="ds-text-label">Reach out at</p>
            <TextLink href="mailto:hello@example.com">hello@example.com</TextLink>
          </div>
          <div>
            <p className="ds-text-label">Find me on</p>
            <div className="site-footer__socials">
              <TextLink href="#" external>
                LinkedIn
              </TextLink>
              <TextLink href="#" external>
                Behance
              </TextLink>
            </div>
          </div>
        </div>

        <p className="ds-text-caption site-footer__copyright">© {year} — Your Name</p>
      </Container>
    </Section>
  )
}

export default Footer
