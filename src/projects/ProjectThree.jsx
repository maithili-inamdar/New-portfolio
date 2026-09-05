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
  TextLink,
} from '../design-system'
import Reveal from '../components/Reveal.jsx'
import './ProjectThree.css'

const ASSET_PATH = '/images/projects/virtual-try-on'
const SOURCE_URL =
  'https://medium.com/@maithiliinamdar/3d-virtual-try-on-for-better-fits-a-ux-case-study-03673469639c'

const SECTIONS = [
  { id: 'overview', label: 'Overview' },
  { id: 'research', label: 'Research' },
  { id: 'personas', label: 'Personas' },
  { id: 'solution', label: 'Strategy & Solution' },
  { id: 'design', label: 'Design' },
  { id: 'outcome', label: 'Outcome' },
]

const PAIN_POINTS = [
  'Fit and sizing uncertainty during online purchases',
  'Brand-to-brand sizing inconsistencies',
  'Difficulty envisioning how a garment translates to their own body type',
  'Wanting a simplified, user-friendly way to virtually try something on',
]

const PROJECT_GOALS = [
  'Enhance the shopping experience through 3D avatar visualization',
  'Build purchase confidence with a detailed virtual try-on feature',
  'Reduce sizing-related returns with more accurate size recommendations',
]

const WORKFLOW_STEPS = [
  'User inputs measurements (height, weight, chest, waist, hip) and selects a body type',
  'Avatar customization — mannequin or facial scan, with hair preferences',
  '3D avatar is generated, with rotation and zoom to inspect it',
  'User selects a garment from the catalog',
  'Virtual visualization shows fit on the avatar with a personalized size recommendation',
]

function ProjectThree() {
  return (
    <article className="project-detail project-three case-study">
      <Section spacing="lg" className="case-study__hero">
        <Container size="default">
          <p className="ds-text-label case-study__eyebrow">Case Study · Concept</p>
          <h1 className="ds-text-h1 case-study__title">3D Virtual Try-On for Better Fits</h1>
          <p className="ds-text-body-large case-study__intro">
            A concept born from a bad online clothing order — exploring whether the same AR
            technology behind virtual eyewear and makeup try-ons could help shoppers trust how a
            garment will actually fit before they buy it.
          </p>
          <MetaRow
            className="case-study__meta"
            items={[
              { label: 'Role', value: 'UX Research & Design (end-to-end)' },
              { label: 'Focus', value: 'Fit confidence & return reduction' },
              { label: 'Platform', value: 'Nykaa Fashion app (concept)' },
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
              src={`${ASSET_PATH}/13-hifi-screens.png`}
              alt="High-fidelity screens from the 3D virtual try-on concept"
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
                  It started with a dress that looked nothing like it did online. That frustration
                  raised a question: augmented reality already lets shoppers "try on" glasses and
                  makeup — why not clothing? This project follows a human-centered process, in five
                  phases, to explore a 3D virtual try-on feature for a fashion e-commerce app.
                </p>
                <h3 className="ds-text-h4 case-study__subheading">Project goals</h3>
                <ul className="case-study__list">
                  {PROJECT_GOALS.map((goal) => (
                    <li key={goal}>{goal}</li>
                  ))}
                </ul>
              </Reveal>

              <Divider />

              <Reveal as="section" id="research" className="case-study__section">
                <h2 className="ds-text-h3">Research</h2>

                <h3 className="ds-text-h4 case-study__subheading">Primary research</h3>
                <p className="ds-text-body">
                  Five interviews with frequent online shoppers, plus a survey of roughly 50
                  respondents, dug into shopping frequency, frustration points, sizing challenges,
                  and how hard it is to visualize a garment before buying.
                </p>
                <Reveal>
                  <ImageFrame
                    ratio="16:9"
                    fit="contain"
                    src={`${ASSET_PATH}/02-research.png`}
                    alt="Research methodology overview"
                    caption="Research methodology — interviews and survey"
                  />
                </Reveal>
                <Card padding="lg" className="case-study__callout">
                  <h4 className="ds-text-label">Pain points that came up again and again</h4>
                  <ul className="case-study__list">
                    {PAIN_POINTS.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </Card>

                <h3 className="ds-text-h4 case-study__subheading">Secondary research</h3>
                <p className="ds-text-body">
                  Coresight Research (Sept. 2022) and Statista data confirmed the pattern the
                  interviews suggested: fit is the single biggest driver of returns. "The most
                  common reason for returns is that the item didn't fit, accounting for 70% of
                  return cases," and inconsistent sizing standards keep U.S. apparel return rates
                  high across the board.
                </p>
                <Reveal className="case-study__image-pair">
                  <ImageFrame
                    ratio="4:3"
                    fit="contain"
                    src={`${ASSET_PATH}/03-return-stats.png`}
                    alt="Coresight Research data on apparel return rates"
                    caption="Coresight Research — apparel return rates"
                  />
                  <ImageFrame
                    ratio="4:3"
                    fit="contain"
                    src={`${ASSET_PATH}/04-survey-stats.png`}
                    alt="PowerReviews consumer survey statistics on returns"
                    caption="PowerReviews — consumer survey statistics"
                  />
                </Reveal>
              </Reveal>

              <Divider />

              <Reveal as="section" id="personas" className="case-study__section">
                <h2 className="ds-text-h3">Personas & empathy maps</h2>
                <p className="ds-text-body">
                  Two personas — Maya, a fashion-conscious online shopper, and Pramod, a practical
                  male shopper — grounded the design decisions that followed in real behavior
                  rather than assumptions.
                </p>
                <Reveal className="case-study__image-pair">
                  <ImageFrame
                    ratio="4:5"
                    fit="contain"
                    src={`${ASSET_PATH}/05-persona-maya.png`}
                    alt="User persona: Maya, a fashion-conscious online shopper"
                    caption="Persona — Maya"
                  />
                  <ImageFrame
                    ratio="4:5"
                    fit="contain"
                    src={`${ASSET_PATH}/06-persona-pramod.png`}
                    alt="User persona: Pramod, a practical male shopper"
                    caption="Persona — Pramod"
                  />
                </Reveal>
                <Reveal className="case-study__image-pair" delay={100}>
                  <ImageFrame
                    ratio="4:5"
                    fit="contain"
                    src={`${ASSET_PATH}/07-empathy-maya.png`}
                    alt="Empathy map for Maya"
                    caption="Empathy map — Maya"
                  />
                  <ImageFrame
                    ratio="4:5"
                    fit="contain"
                    src={`${ASSET_PATH}/08-empathy-pramod.png`}
                    alt="Empathy map for Pramod"
                    caption="Empathy map — Pramod"
                  />
                </Reveal>

                <Card padding="lg" className="case-study__callout case-study__problem">
                  <h4 className="ds-text-label">Problem statement</h4>
                  <p className="ds-text-body-large">
                    "Customers frequently abandon their carts on our fashion e-commerce site due to
                    uncertainty about how clothes will fit and look on their unique body shapes —
                    leading to high return rates and decreased customer satisfaction."
                  </p>
                </Card>
              </Reveal>

              <Divider />

              <Reveal as="section" id="solution" className="case-study__section">
                <h2 className="ds-text-h3">Strategy & solution</h2>
                <p className="ds-text-body">
                  A competitive scan of existing virtual fitting tools found limited avatar
                  customization, inconsistent interfaces, and inconsistent accuracy across the
                  board — room to do better.
                </p>
                <Reveal>
                  <ImageFrame
                    ratio="16:9"
                    fit="contain"
                    src={`${ASSET_PATH}/09-competitive-analysis.png`}
                    alt="Competitive analysis of existing virtual fitting tools"
                    caption="Competitive analysis"
                  />
                </Reveal>

                <h3 className="ds-text-h4 case-study__subheading">Design approach</h3>
                <p className="ds-text-body">
                  Two ways to build the avatar were on the table — photo-based, or
                  measurement-based. Measurement-based won out: it's more precise and more
                  reliable for visualizing actual fit.
                </p>

                <h3 className="ds-text-h4 case-study__subheading">Platform</h3>
                <p className="ds-text-body">
                  The concept was designed for the Nykaa Fashion app, chosen over Ajio, Myntra,
                  Amazon, and Flipkart for its already-intuitive design and seamless experience —
                  a strong base to extend with a try-on feature.
                </p>

                <h3 className="ds-text-h4 case-study__subheading">Feature workflow</h3>
                <ol className="case-study__list case-study__list--numbered">
                  {WORKFLOW_STEPS.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              </Reveal>

              <Divider />

              <Reveal as="section" id="design" className="case-study__section">
                <h2 className="ds-text-h3">Design</h2>

                <Reveal>
                  <ImageFrame
                    ratio="16:9"
                    fit="contain"
                    src={`${ASSET_PATH}/10-user-flow.png`}
                    alt="User flow through the virtual try-on feature"
                    caption="User flow"
                  />
                </Reveal>
                <Reveal delay={80}>
                  <ImageFrame
                    ratio="4:3"
                    fit="contain"
                    src={`${ASSET_PATH}/11-wireframes.png`}
                    alt="Low-fidelity wireframes"
                    caption="Low-fidelity wireframes"
                  />
                </Reveal>
                <p className="ds-text-body">
                  Nykaa Fashion's existing brand identity, color palette, and typography were
                  studied closely so the feature would feel native to the app, not bolted on.
                </p>
                <Reveal>
                  <ImageFrame
                    ratio="16:9"
                    fit="contain"
                    src={`${ASSET_PATH}/12-style-guide.png`}
                    alt="Nykaa Fashion style guide reference"
                    caption="Style guide reference"
                  />
                </Reveal>
                <Reveal delay={80}>
                  <ImageFrame
                    ratio="4:5"
                    fit="contain"
                    src={`${ASSET_PATH}/13-hifi-screens.png`}
                    alt="High-fidelity interface screens"
                    caption="High-fidelity screens"
                  />
                </Reveal>
              </Reveal>

              <Divider />

              <Reveal as="section" id="outcome" className="case-study__section">
                <h2 className="ds-text-h3">Outcome</h2>
                <p className="ds-text-body">
                  Testers responded well to fit accuracy, the personalized avatars, and the size
                  recommendations. The friction points were real too: entering precise
                  measurements is a chore, and facial scanning is a barrier for anyone without a
                  measuring tape on hand — feedback that pointed toward offering pre-built avatars
                  across a range of body types as a lighter-weight starting option.
                </p>
                <p className="ds-text-body">
                  Working through the research end-to-end — from the initial frustration to a
                  tested concept — reinforced how much a clear problem statement and real user
                  feedback shape a stronger design outcome.
                </p>
                <p className="ds-text-body-small case-study__source">
                  Read the full write-up on Medium:{' '}
                  <TextLink href={SOURCE_URL} external>
                    3D Virtual Try-On for Better Fits
                  </TextLink>
                </p>
              </Reveal>
            </GridItem>
          </Grid>
        </Container>
      </Section>
    </article>
  )
}

export default ProjectThree
