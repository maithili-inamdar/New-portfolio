import {
  Section,
  Container,
  Grid,
  GridItem,
  MetaRow,
  ImageFrame,
  Card,
  Divider,
  CaseStudyNav,
} from '../design-system'
import Reveal from '../components/Reveal.jsx'
import './CaseStudy.css'

const SECTIONS = [
  { id: 'overview', label: 'Overview' },
  { id: 'problem', label: 'The Problem' },
  { id: 'solution', label: 'Solution' },
  { id: 'design', label: 'Design' },
  { id: 'outcome', label: 'Outcome' },
]

function ProjectOne() {
  return (
    <article className="project-detail project-one case-study">
      <Section spacing="lg" className="case-study__hero">
        <Container size="default">
          <p className="ds-text-label case-study__eyebrow">Enterprise Product · 0→1</p>
          <h1 className="ds-text-h1 case-study__title">
            Designing an enterprise operations platform from the ground up.
          </h1>
          <p className="ds-text-body-large case-study__intro">
            An enterprise platform bringing scheduling, checkout, group bookings, customer
            management, and operations into one connected system.
          </p>
          <MetaRow
            className="case-study__meta"
            items={[
              { label: 'Role', value: '[Add role, e.g. Product Design, Strategy]' },
              { label: 'Timeline', value: '[Add timeline]' },
              { label: 'Team', value: '[Add team composition]' },
              { label: 'Tools', value: ['[Add tool 1]', '[Add tool 2]'] },
            ]}
          />
        </Container>
      </Section>

      <Section spacing="sm">
        <Container size="wide">
          <Reveal>
            <ImageFrame
              ratio="16:9"
              radius="lg"
              fit="cover"
              src={null}
              alt="Envera enterprise operations platform preview"
              caption="Envera visual — coming soon"
              className="case-study__cover"
            />
          </Reveal>
        </Container>
      </Section>

      <Section spacing="lg">
        <Container size="wide">
          <Grid columns={12} gap="lg" className="case-study__layout">
            <GridItem span={3} className="case-study__nav-col">
              <CaseStudyNav sections={SECTIONS} backHref="/work" backLabel="Back to work" />
            </GridItem>

            <GridItem span={9} className="case-study__content">
              <Reveal as="section" id="overview" className="case-study__section">
                <h2 className="ds-text-h3">Overview</h2>
                <p className="ds-text-body">
                  [Set up the context: what operations the platform needed to bring together,
                  and why scheduling, checkout, bookings, customers, and operations living apart
                  was a problem worth solving.]
                </p>

                <div className="case-study__compare">
                  <div className="case-study__compare-col">
                    <p className="ds-text-label case-study__compare-label">What existed before</p>
                    <p className="ds-text-body">
                      [Describe the fragmented tools/processes the platform replaced.]
                    </p>
                  </div>
                  <div className="case-study__compare-col">
                    <p className="ds-text-label case-study__compare-label">What we built</p>
                    <p className="ds-text-body">
                      [Describe the unified system that replaced them.]
                    </p>
                  </div>
                </div>
              </Reveal>

              <Divider />

              <Reveal as="section" id="problem" className="case-study__section">
                <h2 className="ds-text-h3">The problem</h2>
                <p className="ds-text-body">
                  [Describe the core workflow complexity — e.g. the range of user roles,
                  competing priorities, or scale that made this a hard information-architecture
                  problem, not just a UI problem.]
                </p>
                <Card padding="lg" className="case-study__callout">
                  <h4 className="ds-text-label">Constraints</h4>
                  <ul className="case-study__list">
                    <li>[Constraint 1]</li>
                    <li>[Constraint 2]</li>
                    <li>[Constraint 3]</li>
                  </ul>
                </Card>
              </Reveal>

              <Divider />

              <Reveal as="section" id="solution" className="case-study__section">
                <h2 className="ds-text-h3">Solution</h2>
                <p className="ds-text-body">
                  [Explain the approach taken to unify scheduling, checkout, bookings, and
                  operations into one connected system, and the key decisions behind it.]
                </p>

                <div className="case-study__stats">
                  <div>
                    <p className="ds-text-label case-study__stat-label">[Metric label]</p>
                    <p className="ds-text-h3 case-study__stat-value">[Value]</p>
                  </div>
                  <div>
                    <p className="ds-text-label case-study__stat-label">[Metric label]</p>
                    <p className="ds-text-h3 case-study__stat-value">[Value]</p>
                  </div>
                </div>

                <h3 className="ds-text-h4 case-study__subheading">Design systems &amp; scale</h3>
                <p className="ds-text-body">
                  [Note how a shared design system supported complex workflows across the
                  platform's surfaces.]
                </p>
              </Reveal>

              <Divider />

              <Reveal as="section" id="design" className="case-study__section">
                <h2 className="ds-text-h3">Design</h2>
                <Reveal>
                  <ImageFrame
                    ratio="16:9"
                    fit="contain"
                    src={null}
                    alt="Envera information architecture / flows"
                    caption="Information architecture — coming soon"
                  />
                </Reveal>
                <Reveal delay={80}>
                  <ImageFrame
                    ratio="16:9"
                    fit="contain"
                    src={null}
                    alt="Envera high-fidelity screens"
                    caption="High-fidelity screens — coming soon"
                  />
                </Reveal>
              </Reveal>

              <Divider />

              <Reveal as="section" id="outcome" className="case-study__section">
                <h2 className="ds-text-h3">Outcome</h2>
                <p className="ds-text-body">
                  [Summarize the result — adoption, efficiency gained, or feedback from the
                  teams who now run operations through the platform.]
                </p>
              </Reveal>
            </GridItem>
          </Grid>
        </Container>
      </Section>
    </article>
  )
}

export default ProjectOne
