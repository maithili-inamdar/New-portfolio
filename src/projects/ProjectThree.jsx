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
import ReadingProgress from '../components/ReadingProgress.jsx'
import NextProjects from './NextProjects.jsx'
import './CaseStudy.css'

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
  'Enable users to visualize how clothing will fit on a 3D avatar',
  'Build purchase confidence with a detailed, realistic virtual try-on feature',
  'Reduce sizing-related returns with accurate, measurement-based size recommendations',
]

const WORKFLOW_STEPS = [
  'User inputs measurements (height, weight, chest, waist, hip) and selects a body type',
  'Avatar customization - mannequin or face scan, with hair and feature preferences',
  'A lifelike 3D avatar is generated, with rotation and zoom to inspect it from every angle',
  'User selects a garment to try on virtually',
  'Visualization shows the garment on the avatar alongside a personalized size recommendation',
]

function ProjectThree() {
  return (
    <article className="project-detail project-three case-study">
      <ReadingProgress />
      <Section spacing="lg" className="case-study__hero">
        <Container size="wide">
          <Grid columns={12} gap="lg" className="case-study__hero-grid">
            <GridItem span={6} className="case-study__hero-text">
              <p className="ds-text-label case-study__eyebrow">
                Case Study · Nykaa Fashion (Concept)
              </p>
              <h1 className="ds-text-h1 case-study__title">
                Integrating 3D virtual fitting to reduce returns on Nykaa Fashion
              </h1>
              <p className="ds-text-body-large case-study__intro">
                A concept born from a bad online clothing order - exploring whether the same AR
                technology behind virtual eyewear and makeup try-ons could help shoppers trust
                how a garment will actually fit before they buy it.
              </p>
              <MetaRow
                className="case-study__meta"
                items={[
                  { label: 'Role', value: 'UX Research & Design (end-to-end)' },
                  { label: 'Duration', value: '4 weeks · 2024' },
                  { label: 'Platform', value: 'Nykaa Fashion app (concept)' },
                  { label: 'Tools', value: ['Figma', 'Illustrator'] },
                ]}
              />
            </GridItem>
            <GridItem span={6} className="case-study__hero-image case-study__hero-image--natural">
              <Reveal>
                <ImageFrame
                  ratio="1024:546"
                  radius="lg"
                  fit="contain"
                  src={`${ASSET_PATH}/01-hero.webp`}
                  alt="3D virtual try-on concept cover - avatar creation and try-on screens on the Nykaa Fashion app"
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
              <CaseStudyNav sections={SECTIONS} backHref="/#work" backLabel="Back to work" />
            </GridItem>

            <GridItem span={9} className="case-study__content">
              <Reveal as="section" id="overview" className="case-study__section">
                <h2 className="ds-text-h3">Overview</h2>
                <p className="ds-text-body">
                  It started with a dress that looked nothing like it did online. That frustration
                  raised a question: augmented reality already lets shoppers "try on" glasses and
                  makeup - why not clothing? This project follows the design thinking process to
                  explore a 3D virtual try-on feature for a fashion e-commerce app.
                </p>
                <Reveal>
                  <ImageFrame
                    ratio="auto"
                    fit="contain"
                    src={`${ASSET_PATH}/02-design-process.webp`}
                    alt="Design thinking process: Empathize, Define, Ideate, Design, Test"
                    caption="Design thinking process - Empathize, Define, Ideate, Design, Test"
                  />
                </Reveal>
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
                  Coresight Research (Sept. 2022) put the average online apparel return rate at
                  24.4%, with sizing the single biggest driver - a separate consumer survey found
                  70% of returns come down to "the item doesn't fit," and inconsistent sizing
                  standards keep return rates high across the board.
                </p>
                <Reveal className="case-study__image-pair">
                  <ImageFrame
                    ratio="auto"
                    fit="contain"
                    src={`${ASSET_PATH}/03-return-rate-stats.webp`}
                    alt="Coresight Research infographic on U.S. online apparel return rates"
                    caption="Coresight Research - U.S. online apparel return rates"
                  />
                  <ImageFrame
                    ratio="auto"
                    fit="contain"
                    src={`${ASSET_PATH}/04-fit-survey-stats.webp`}
                    alt="Consumer survey on reasons for returning online purchases"
                    caption="Consumer survey - top reasons for returning online purchases"
                  />
                </Reveal>
              </Reveal>

              <Divider />

              <Reveal as="section" id="personas" className="case-study__section">
                <h2 className="ds-text-h3">Personas & empathy maps</h2>
                <p className="ds-text-body">
                  Two personas - Maya, a fashion-conscious online shopper, and Pramod, a practical
                  male shopper - grounded the design decisions that followed in real behavior
                  rather than assumptions.
                </p>
                <Reveal className="case-study__image-pair">
                  <ImageFrame
                    ratio="auto"
                    fit="contain"
                    src={`${ASSET_PATH}/05-persona-maya.webp`}
                    alt="User persona: Maya, a 28-year-old marketing manager in Mumbai"
                    caption="Persona - Maya"
                  />
                  <ImageFrame
                    ratio="auto"
                    fit="contain"
                    src={`${ASSET_PATH}/06-persona-pramod.webp`}
                    alt="User persona: Pramod, a 40-year-old architect in Mumbai"
                    caption="Persona - Pramod"
                  />
                </Reveal>
                <Reveal className="case-study__image-pair" delay={100}>
                  <ImageFrame
                    ratio="auto"
                    fit="contain"
                    src={`${ASSET_PATH}/07-empathy-map-maya.webp`}
                    alt="Empathy map for Maya - what she thinks, does, says, and feels"
                    caption="Empathy map - Maya"
                  />
                  <ImageFrame
                    ratio="auto"
                    fit="contain"
                    src={`${ASSET_PATH}/08-empathy-map-pramod.webp`}
                    alt="Empathy map for Pramod - what he thinks, does, says, and feels"
                    caption="Empathy map - Pramod"
                  />
                </Reveal>

                <Card padding="lg" className="case-study__callout case-study__problem">
                  <h4 className="ds-text-label">Problem statement</h4>
                  <p className="ds-text-body-large">
                    "Customers frequently abandon their carts on our fashion e-commerce site due to
                    uncertainty about how clothes will fit and look on their unique body shapes -
                    leading to high return rates and decreased customer satisfaction."
                  </p>
                </Card>
              </Reveal>

              <Divider />

              <Reveal as="section" id="solution" className="case-study__section">
                <h2 className="ds-text-h3">Strategy & solution</h2>
                <p className="ds-text-body">
                  A competitive scan of existing virtual fitting tools - VIUIBOX, YourFit by
                  3DLOOK.ai, and Styleme.ai - found limited avatar customization, inconsistent
                  interfaces, and inconsistent accuracy across the board - room to do better.
                </p>
                <Reveal>
                  <ImageFrame
                    ratio="auto"
                    fit="contain"
                    src={`${ASSET_PATH}/09-competitive-analysis.webp`}
                    alt="Competitive analysis of VIUIBOX, YourFit by 3DLOOK.ai, and Styleme.ai"
                    caption="Competitive analysis - VIUIBOX, YourFit by 3DLOOK.ai, Styleme.ai"
                  />
                </Reveal>

                <h3 className="ds-text-h4 case-study__subheading">Design approach</h3>
                <p className="ds-text-body">
                  Two ways to build the avatar were on the table - photo-based, or
                  measurement-based. Measurement-based won out: it's more precise and more
                  reliable for visualizing actual fit.
                </p>

                <h3 className="ds-text-h4 case-study__subheading">Platform</h3>
                <p className="ds-text-body">
                  The concept was designed for the Nykaa Fashion app - chosen for its already
                  intuitive design, which lets shoppers move through the experience without much
                  frustration, and a strong base to extend with a try-on feature.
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
                    ratio="auto"
                    fit="contain"
                    src={`${ASSET_PATH}/10-user-flow.webp`}
                    alt="User flow through the virtual try-on feature, from home to add to bag"
                    caption="User flow"
                  />
                </Reveal>
                <Reveal delay={80}>
                  <ImageFrame
                    ratio="auto"
                    fit="contain"
                    src={`${ASSET_PATH}/11-low-fi-wireframes.webp`}
                    alt="Low-fidelity wireframes sketched by hand"
                    caption="Low-fidelity wireframes"
                  />
                </Reveal>
                <p className="ds-text-body">
                  The palette anchors to Nykaa's signature pink alongside black and white, so the
                  feature reads as native to the app rather than bolted on.
                </p>
                <Reveal>
                  <ImageFrame
                    ratio="auto"
                    fit="contain"
                    src={`${ASSET_PATH}/12-style-guide.webp`}
                    alt="Style guide - Nykaa Pink, black, and white"
                    caption="Style guide - Nykaa Pink, black, white"
                  />
                </Reveal>
                <Reveal delay={80}>
                  <ImageFrame
                    ratio="auto"
                    fit="contain"
                    src={`${ASSET_PATH}/13-hifi-screens.webp`}
                    alt="High-fidelity screens - try-on entry point, avatar personalization, face scan, and wishlist try-on"
                    caption="High-fidelity screens - from product page to a personalized avatar and wishlist try-on"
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
                  measuring tape on hand - feedback that pointed toward offering pre-built avatars
                  across a range of body types as a lighter-weight starting option.
                </p>
                <p className="ds-text-body">
                  Working through the research end-to-end - from the initial frustration to a
                  tested concept - reinforced how much a clear problem statement and real user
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
      <NextProjects currentId="virtual-try-on" />
    </article>
  )
}

export default ProjectThree
