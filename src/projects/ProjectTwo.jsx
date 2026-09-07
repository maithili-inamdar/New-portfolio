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

function ProjectTwo() {
  return (
    <article className="project-detail project-two case-study">
      <Section spacing="lg" className="case-study__hero">
        <Container size="wide">
          <Grid columns={12} gap="lg" className="case-study__hero-grid">
            <GridItem span={6} className="case-study__hero-text">
              <p className="ds-text-label case-study__eyebrow">[Add ClubCore category]</p>
              <h1 className="ds-text-h1 case-study__title">[Add ClubCore project title]</h1>
              <p className="ds-text-body-large case-study__intro">
                [Add a 1-2 sentence project intro - problem, role, outcome.]
              </p>
              <MetaRow
                className="case-study__meta"
                items={[
                  { label: 'Role', value: '[Add role]' },
                  { label: 'Timeline', value: '[Add timeline]' },
                  { label: 'Team', value: '[Add team composition]' },
                  { label: 'Tools', value: ['[Add tool 1]', '[Add tool 2]'] },
                ]}
              />
            </GridItem>
            <GridItem span={6} className="case-study__hero-image">
              <Reveal>
                <ImageFrame
                  ratio="4:3"
                  radius="lg"
                  fit="cover"
                  src={null}
                  alt="ClubCore product preview"
                  caption="ClubCore visual - coming soon"
                  className="case-study__cover"
                />
              </Reveal>
            </GridItem>
          </Grid>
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
                  [Set up the context: who ClubCore is for and what problem prompted the
                  project.]
                </p>

                <div className="case-study__compare">
                  <div className="case-study__compare-col">
                    <p className="ds-text-label case-study__compare-label">What existed before</p>
                    <p className="ds-text-body">
                      [Describe the state of things before this project.]
                    </p>
                  </div>
                  <div className="case-study__compare-col">
                    <p className="ds-text-label case-study__compare-label">What we built</p>
                    <p className="ds-text-body">[Describe what was built instead.]</p>
                  </div>
                </div>
              </Reveal>

              <Divider />

              <Reveal as="section" id="problem" className="case-study__section">
                <h2 className="ds-text-h3">The problem</h2>
                <p className="ds-text-body">
                  [Describe the core challenge that shaped the design direction.]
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
                  [Explain the approach taken and the key decisions behind it.]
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
              </Reveal>

              <Divider />

              <Reveal as="section" id="design" className="case-study__section">
                <h2 className="ds-text-h3">Design</h2>
                <Reveal>
                  <ImageFrame
                    ratio="16:9"
                    fit="contain"
                    src={null}
                    alt="ClubCore flows"
                    caption="Flows - coming soon"
                  />
                </Reveal>
                <Reveal delay={80}>
                  <ImageFrame
                    ratio="16:9"
                    fit="contain"
                    src={null}
                    alt="ClubCore high-fidelity screens"
                    caption="High-fidelity screens - coming soon"
                  />
                </Reveal>
              </Reveal>

              <Divider />

              <Reveal as="section" id="outcome" className="case-study__section">
                <h2 className="ds-text-h3">Outcome</h2>
                <p className="ds-text-body">
                  [Summarize the result - impact, feedback, or what shipped.]
                </p>
              </Reveal>
            </GridItem>
          </Grid>
        </Container>
      </Section>
    </article>
  )
}

export default ProjectTwo
