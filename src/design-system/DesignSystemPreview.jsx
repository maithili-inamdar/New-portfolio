import {
  Container,
  Section,
  Grid,
  GridItem,
  SectionHeading,
  Button,
  TextLink,
  Badge,
  IconButton,
  Card,
  ImageFrame,
  Divider,
  MetaRow,
  CaseStudyNav,
} from './index.js'
import './DesignSystemPreview.css'

const COLOR_TOKENS = [
  ['background', '--ds-color-background'],
  ['surface', '--ds-color-surface'],
  ['surface-subtle', '--ds-color-surface-subtle'],
  ['text-primary', '--ds-color-text-primary'],
  ['text-secondary', '--ds-color-text-secondary'],
  ['text-muted', '--ds-color-text-muted'],
  ['border', '--ds-color-border'],
  ['accent', '--ds-color-accent'],
  ['accent-hover', '--ds-color-accent-hover'],
  ['inverse-background', '--ds-color-inverse-background'],
  ['inverse-text', '--ds-color-inverse-text'],
]

const TYPE_SCALE = [
  ['Display', 'ds-text-display'],
  ['H1', 'ds-text-h1'],
  ['H2', 'ds-text-h2'],
  ['H3', 'ds-text-h3'],
  ['H4', 'ds-text-h4'],
  ['Body Large', 'ds-text-body-large'],
  ['Body', 'ds-text-body'],
  ['Body Small', 'ds-text-body-small'],
  ['Caption', 'ds-text-caption'],
  ['Label', 'ds-text-label'],
  ['Navigation', 'ds-text-nav'],
]

const SPACING_SCALE = [4, 8, 12, 16, 24, 32, 48, 64, 80, 96, 120, 160]

/**
 * Internal-only page for visually reviewing every design token and
 * component in one place. Not part of the portfolio itself.
 */
function DesignSystemPreview() {
  return (
    <div className="dsp-page">
      <Container>
        <header className="dsp-header">
          <h1 className="ds-text-h2">Design System Preview</h1>
          <p className="ds-text-body dsp-header__note">
            Internal component-library reference. Not a portfolio page.
          </p>
        </header>

        {/* Colors */}
        <Section spacing="sm" as="div">
          <SectionHeading heading="Color tokens" />
          <div className="dsp-swatch-grid">
            {COLOR_TOKENS.map(([name, varName]) => (
              <div className="dsp-swatch" key={name}>
                <div className="dsp-swatch__color" style={{ background: `var(${varName})` }} />
                <span className="ds-text-body-small">{name}</span>
                <span className="ds-text-caption">{varName}</span>
              </div>
            ))}
          </div>
        </Section>

        <Divider />

        {/* Typography */}
        <Section spacing="sm" as="div">
          <SectionHeading heading="Typography scale" />
          <div className="dsp-type-list">
            {TYPE_SCALE.map(([label, cls]) => (
              <div className="dsp-type-row" key={cls}>
                <span className="ds-text-caption dsp-type-row__label">{label}</span>
                <span className={cls}>The quick brown fox jumps</span>
              </div>
            ))}
          </div>
        </Section>

        <Divider />

        {/* Spacing */}
        <Section spacing="sm" as="div">
          <SectionHeading heading="Spacing scale" />
          <div className="dsp-spacing-list">
            {SPACING_SCALE.map((px) => (
              <div className="dsp-spacing-row" key={px}>
                <span className="ds-text-caption dsp-spacing-row__label">{px}px</span>
                <div className="dsp-spacing-row__bar" style={{ width: `${px}px` }} />
              </div>
            ))}
          </div>
        </Section>

        <Divider />

        {/* Buttons */}
        <Section spacing="sm" as="div">
          <SectionHeading heading="Buttons" />
          <div className="dsp-row">
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="primary" disabled>
              Disabled
            </Button>
          </div>
          <div className="dsp-row">
            <Button variant="primary" size="sm">
              Small
            </Button>
            <Button variant="primary" size="md">
              Medium
            </Button>
            <Button variant="primary" size="lg">
              Large
            </Button>
          </div>
        </Section>

        <Divider />

        {/* Links */}
        <Section spacing="sm" as="div">
          <SectionHeading heading="Links" />
          <div className="dsp-row">
            <TextLink href="#">Standard link</TextLink>
            <TextLink href="#" external>
              External link
            </TextLink>
          </div>
        </Section>

        <Divider />

        {/* Badges */}
        <Section spacing="sm" as="div">
          <SectionHeading heading="Badges" />
          <div className="dsp-row">
            <Badge variant="default">Default</Badge>
            <Badge variant="accent">Accent</Badge>
            <Badge variant="outline">Outline</Badge>
          </div>
        </Section>

        <Divider />

        {/* Icon buttons */}
        <Section spacing="sm" as="div">
          <SectionHeading heading="Icon buttons" />
          <div className="dsp-row">
            <IconButton icon="≡" label="Open menu" />
            <IconButton icon="→" label="Next" variant="ghost" />
            <IconButton icon="×" label="Close" size="sm" />
          </div>
        </Section>

        <Divider />

        {/* Cards */}
        <Section spacing="sm" as="div">
          <SectionHeading heading="Cards" />
          <div className="dsp-card-grid">
            <Card padding="md">
              <h3 className="ds-text-h4">Static card</h3>
              <p className="ds-text-body-small">Base card with default padding.</p>
            </Card>
            <Card padding="md" interactive as="button">
              <h3 className="ds-text-h4">Interactive card</h3>
              <p className="ds-text-body-small">Hover or focus to see affordance.</p>
            </Card>
          </div>
        </Section>

        <Divider />

        {/* Image frames: consistency via treatment, not a forced ratio */}
        <Section spacing="sm" as="div">
          <SectionHeading
            heading="Image frames"
            description="Different content calls for different ratios - a wide dashboard, a tall mobile screen, a contained UI shot. Radius and framing stay consistent; the ratio doesn't have to."
          />
          <div className="dsp-card-grid">
            <ImageFrame ratio="16:9" radius="md" caption="16:9 - wide dashboard" />
            <ImageFrame ratio="9:16" radius="md" caption="9:16 - tall mobile screen" />
            <ImageFrame ratio="4:3" radius="md" caption="4:3 - contained UI screen" />
            <ImageFrame ratio="1:1" radius="full" caption="1:1 + full radius - e.g. a circular personal photo" />
            <ImageFrame ratio="1:1" radius="lg" caption="1:1 + large radius - the square alternative, undecided" />
          </div>
        </Section>

        <Divider />

        {/* Section heading variants */}
        <Section spacing="sm" as="div">
          <SectionHeading
            eyebrow="Eyebrow label"
            heading="Section heading with all parts"
            description="Supporting description text that sits below the heading and explains more context."
          />
        </Section>

        <Divider />

        {/* Container behavior */}
        <Section spacing="sm" as="div">
          <SectionHeading heading="Container widths" />
          <Container size="narrow" className="dsp-container-demo">
            narrow
          </Container>
          <Container size="default" className="dsp-container-demo">
            default
          </Container>
          <Container size="wide" className="dsp-container-demo">
            wide
          </Container>
          <Container size="full" className="dsp-container-demo">
            full - no max-width, no padding
          </Container>
        </Section>

        <Divider />

        {/* Grid: two-column, text + visual, and asymmetric compositions */}
        <Section spacing="sm" as="div">
          <SectionHeading
            heading="Grid - structured, non-uniform composition"
            description="The same primitive produces an even split, a text + visual pairing, or an asymmetric layout. Everything stacks to one column on mobile."
          />

          <p className="ds-text-label dsp-grid-demo-label">Even two-column</p>
          <Grid columns={2} className="dsp-grid-demo">
            <GridItem>
              <div className="dsp-grid-demo__block">Column A</div>
            </GridItem>
            <GridItem>
              <div className="dsp-grid-demo__block">Column B</div>
            </GridItem>
          </Grid>

          <p className="ds-text-label dsp-grid-demo-label">Text + visual (asymmetric)</p>
          <Grid columns={12} className="dsp-grid-demo">
            <GridItem span={5}>
              <div className="dsp-grid-demo__block">
                Narrative text column - a shorter, reading-width block of copy sitting
                beside a larger visual.
              </div>
            </GridItem>
            <GridItem span={7}>
              <ImageFrame ratio="4:3" radius="md" />
            </GridItem>
          </Grid>

          <p className="ds-text-label dsp-grid-demo-label">Asymmetric offset</p>
          <Grid columns={12} className="dsp-grid-demo">
            <GridItem span={4} start={3}>
              <div className="dsp-grid-demo__block">Offset block, not edge-aligned</div>
            </GridItem>
            <GridItem span={5}>
              <div className="dsp-grid-demo__block">Adjacent block</div>
            </GridItem>
          </Grid>
        </Section>

        <Divider />

        {/* Meta row: label/value spec sheet for case-study headers */}
        <Section spacing="sm" as="div">
          <SectionHeading heading="Meta row" />
          <MetaRow
            items={[
              { label: 'Role', value: ['Product Design', 'Strategy'] },
              { label: 'Timeline', value: '6 weeks' },
              { label: 'Team', value: ['Project Lead', '2 Product Designers'] },
              { label: 'Tools', value: ['Figma', 'Framer'] },
            ]}
          />
        </Section>

        <Divider />

        {/* Case study nav: scrollspy sidebar, demoed against the three
            short sections directly below it */}
        <Section spacing="sm" as="div">
          <SectionHeading
            heading="Case study nav"
            description="Scroll the preview list on the right - the active section highlights automatically."
          />
          <Grid columns={12} className="dsp-grid-demo">
            <GridItem span={3}>
              <CaseStudyNav
                backHref="#"
                backLabel="Work"
                sections={[
                  { id: 'dsp-case-overview', label: 'Overview' },
                  { id: 'dsp-case-solution', label: 'Solution' },
                  { id: 'dsp-case-outcome', label: 'Outcome' },
                ]}
              />
            </GridItem>
            <GridItem span={9}>
              <div className="dsp-case-demo">
                <section id="dsp-case-overview" className="dsp-case-demo__section">
                  <p className="ds-text-label">Overview</p>
                  <p className="ds-text-body">Placeholder section content for scrollspy demo purposes only.</p>
                </section>
                <section id="dsp-case-solution" className="dsp-case-demo__section">
                  <p className="ds-text-label">Solution</p>
                  <p className="ds-text-body">Placeholder section content for scrollspy demo purposes only.</p>
                </section>
                <section id="dsp-case-outcome" className="dsp-case-demo__section">
                  <p className="ds-text-label">Outcome</p>
                  <p className="ds-text-body">Placeholder section content for scrollspy demo purposes only.</p>
                </section>
              </div>
            </GridItem>
          </Grid>
        </Section>
      </Container>

      <Divider />

      {/* Full-bleed: Section has no horizontal padding of its own, so a
          visual placed directly inside it (outside any Container) runs
          edge-to-edge - no bleed math needed, just placement. */}
      <Section spacing="sm" as="div" background="surface">
        <Container size="narrow" className="dsp-bleed-note">
          <SectionHeading
            eyebrow="Full-bleed section"
            heading="A visual placed outside Container spans edge-to-edge"
            description="No special prop - this is the default behavior of Section. Nest a Container only where content needs to be constrained."
          />
        </Container>
        <ImageFrame ratio="21:9" radius="none" />
      </Section>
    </div>
  )
}

export default DesignSystemPreview
