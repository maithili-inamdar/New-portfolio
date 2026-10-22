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
import ReadingProgress from '../components/ReadingProgress.jsx'
import CompareSlider from '../components/CompareSlider.jsx'
import NextProjects from './NextProjects.jsx'
import './CaseStudy.css'
import './ProjectTwo.css'

const ASSET_PATH = '/images/projects/clubcore'

const SECTIONS = [
  { id: 'overview', label: 'The Product' },
  { id: 'pos', label: 'The Register' },
  { id: 'tee-sheet', label: 'The Tee Sheet' },
  { id: 'design-system', label: 'One Product' },
  { id: 'outcome', label: 'Closing' },
]

const MODULES = [
  'Dashboard',
  'Point of Sale',
  'Tee Sheet',
  'Event Calendar',
  'Memberships & reservations',
]

// The six audit issues, grouped into the three things staff actually felt.
const POS_PROBLEMS = [
  {
    title: 'Nothing leads',
    body: 'Every tile, colour and button carries the same weight, so staff scan everything to find anything.',
  },
  {
    title: 'Space is wasted',
    body: 'Wide gaps between categories mean more scrolling and fewer products on screen.',
  },
  {
    title: 'Checkout is a pile',
    body: 'Totals, discounts, tax, payment and notes share one corner, and Pay looks like every other button.',
  },
]

const POS_CHANGES = [
  {
    title: 'A quick menu for the usual',
    body: 'The 20 most-ordered items sit one tap away, so most orders never enter a category.',
  },
  {
    title: 'Two zones, two jobs',
    body: 'Browsing and the active order now look different, so staff always know which one they are in.',
  },
  {
    title: 'Pay stands out',
    body: 'One primary action leads and the rest step back. The next move is obvious when speed matters most.',
  },
]

const TEE_SHEET_CHANGES = [
  {
    title: 'Easier to scan',
    body: 'Refined type, spacing and hierarchy make a busy day readable at a glance, at the same information density.',
  },
  {
    title: 'Extras step aside',
    body: 'Heat Map and Rate Map moved to a right-hand panel: still close, no longer competing with the grid.',
  },
  {
    title: 'Booking where you look',
    body: 'Inline "+" actions put reservations exactly where staff already are, with no change to the workflow.',
  },
]

const TEE_SHEET_ACTIONS = [
  'Book Tee Time',
  'Block Slots',
  'Golf Outing',
  'League Event',
  'Shotgun Start',
  'Add Instruction',
  'Add Group Reservation',
]

const FOUNDATIONS = [
  {
    title: 'Type',
    body: 'Display and heading styles, regular body text, and a mono caption for details like tee times.',
  },
  {
    title: 'Colour',
    body: 'Every colour has a job (brand, success, warning, error), never a screen.',
  },
  {
    title: 'Spacing',
    body: 'One 2-32px spacing scale and one 4-16px radius scale, used everywhere.',
  },
]

const PRINCIPLES = ['Consistency', 'Hierarchy', 'Scalability', 'Clarity']

function Chips({ items }) {
  return (
    <ul className="cc-chips">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}

function Beats({ items }) {
  return (
    <ol className="cc-beats">
      {items.map(({ title, body }) => (
        <li key={title}>
          <h4>{title}</h4>
          <p>{body}</p>
        </li>
      ))}
    </ol>
  )
}

function ProjectTwo() {
  return (
    <article className="project-detail project-two case-study">
      <ReadingProgress />
      <Section spacing="lg" className="case-study__hero">
        <Container size="wide">
          <Grid columns={12} gap="lg" className="case-study__hero-grid">
            <GridItem span={6} className="case-study__hero-text">
              <p className="ds-text-label case-study__eyebrow">
                Enterprise Golf Management Platform · Product Redesign
              </p>
              <h1 className="ds-text-h1 case-study__title">
                Modernising a platform without moving anything staff rely on.
              </h1>
              <p className="ds-text-body-large case-study__intro">
                A UX/UI redesign of a desktop application golf clubs use all day, built to feel
                new while every workflow stayed familiar.
              </p>
              <MetaRow
                className="case-study__meta"
                items={[
                  { label: 'Role', value: 'UX/UI Designer' },
                  { label: 'Project', value: 'Enterprise Product Redesign' },
                  { label: 'Platform', value: 'Enterprise Desktop Application' },
                  { label: 'Constraint', value: 'No change to established workflows' },
                ]}
              />
            </GridItem>
            <GridItem span={6} className="case-study__hero-image">
              <Reveal>
                <ImageFrame
                  ratio="2:1"
                  radius="lg"
                  fit="cover"
                  src={`${ASSET_PATH}/00-hero-calendar-showcase.png`}
                  alt="ClubCore event calendar shown on a laptop beside a golf ball, month view with golf league, banquet and outing events"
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
                <h2 className="ds-text-h3">A platform clubs run their day on</h2>
                <p className="cc-lede">
                  ClubCore is the software behind a golf club&apos;s day. Staff have used it for
                  years and know it by heart.
                </p>
                <p className="ds-text-body">
                  That made the brief delicate: make it modern, clear and consistent, and do not
                  move a single thing people depend on.
                </p>
                <Chips items={MODULES} />
                <Reveal>
                  <ImageFrame
                    ratio="auto"
                    fit="contain"
                    src={`${ASSET_PATH}/06-dashboard-reporting.png`}
                    alt="ClubCore dashboard showing a sales chart, department breakdown, and gross sales by category"
                    caption="Dashboard: sales reporting across every department"
                  />
                </Reveal>
                <p className="ds-text-body">
                  Two screens carry the whole approach: the register and the tee sheet.
                </p>
              </Reveal>

              <Divider />

              <Reveal as="section" id="pos" className="case-study__section">
                <h2 className="ds-text-h3">The register, mid-rush</h2>
                <p className="cc-lede">
                  Picture the busiest hour of the day: a line at the counter, and a screen that
                  treats every button as equally important.
                </p>
                <Reveal>
                  <ImageFrame
                    ratio="auto"
                    fit="contain"
                    src={`${ASSET_PATH}/01-pos-before.png`}
                    alt="Before redesign: Point of Sale interface with inconsistent colours, weak hierarchy, and cluttered checkout panel"
                    caption="Before: the audit found six issues, which came down to three"
                  />
                </Reveal>
                <div className="case-study__compare case-study__compare--three">
                  {POS_PROBLEMS.map(({ title, body }) => (
                    <div className="case-study__compare-col" key={title}>
                      <p className="ds-text-label case-study__compare-label">{title}</p>
                      <p className="ds-text-body">{body}</p>
                    </div>
                  ))}
                </div>
                <Card padding="lg" className="case-study__callout">
                  <h4 className="ds-text-label">The rule</h4>
                  <p className="ds-text-body">
                    No workflow could be removed, renamed or re-sequenced. Only the visual layer
                    changed; the data model stayed untouched.
                  </p>
                </Card>

                <h3 className="ds-text-label case-study__compare-label">What changed</h3>
                <Beats items={POS_CHANGES} />
                <p className="ds-text-body-small case-study__source">
                  Underneath: a three-level type scale, an 8px spacing grid, and a right-aligned
                  price column that reads in one downward scan.
                </p>
                <Reveal>
                  <CompareSlider
                    before={`${ASSET_PATH}/01-pos-before.png`}
                    after={`${ASSET_PATH}/02-pos-after.png`}
                    beforeAlt="Before redesign: Point of Sale interface with inconsistent colours, weak hierarchy, and cluttered checkout panel"
                    afterAlt="After redesign: ClubCore Point of Sale interface with a persistent quick menu, clear typographic hierarchy, and elevated Pay action"
                    ratio="2250 / 1470"
                    caption="Drag to compare: the Point of Sale redesign, v5.0"
                  />
                </Reveal>
              </Reveal>

              <Divider />

              <Reveal as="section" id="tee-sheet" className="case-study__section">
                <h2 className="ds-text-h3">The tee sheet: change less, say more</h2>
                <p className="cc-lede">
                  Here the job was the opposite. Staff know this screen cold, so the layout, the
                  calendar and the actions stayed exactly where they were.
                </p>
                <p className="ds-text-body">
                  The redesign worked on the surface instead: clarity, consistency and calm.
                </p>
                <Beats items={TEE_SHEET_CHANGES} />
                <Reveal>
                  <ImageFrame
                    ratio="auto"
                    fit="contain"
                    src={`${ASSET_PATH}/04-tee-sheet-after.png`}
                    alt="Redesigned ClubCore Tee Sheet with colour-coded block types, simplified filter tabs, and a cleaner dual-course layout"
                    caption="Redesigned Tee Sheet, v5.0: simplified filters, inline booking, colour-coded blocks, cleaner dual-course view"
                  />
                </Reveal>
                <p className="ds-text-body">
                  It is more than a booking screen. It is the hub staff use to run the whole day.
                </p>
                <Chips items={TEE_SHEET_ACTIONS} />
                <Reveal>
                  <ImageFrame
                    ratio="auto"
                    fit="contain"
                    src={`${ASSET_PATH}/05-reservation-modal.png`}
                    alt="Tee time booking modal with structured player entry rows and a clear action hierarchy"
                    caption="Reservation entry: structured player rows, clear action hierarchy"
                  />
                </Reveal>
              </Reveal>

              <Divider />

              <Reveal as="section" id="design-system" className="case-study__section">
                <h2 className="ds-text-h3">Making many screens feel like one product</h2>
                <p className="cc-lede">
                  By the second module the pattern was clear: polishing screens one by one would
                  never add up to a product.
                </p>
                <p className="ds-text-body">So the pieces underneath became shared.</p>
                <div className="case-study__compare case-study__compare--three">
                  {FOUNDATIONS.map(({ title, body }) => (
                    <div className="case-study__compare-col" key={title}>
                      <p className="ds-text-label case-study__compare-label">{title}</p>
                      <p className="ds-text-body">{body}</p>
                    </div>
                  ))}
                </div>
                <p className="ds-text-body">
                  One button system, one set of status chips (Active, Reserved, Cancelled, No
                  Show, Checked In, Expired), one table, one set of form controls and one
                  information card, reused in every module.
                </p>
                <p className="ds-text-label case-study__compare-label">
                  Four ideas behind every call
                </p>
                <Chips items={PRINCIPLES} />
              </Reveal>

              <Divider />

              <Reveal as="section" id="outcome" className="case-study__section">
                <h2 className="ds-text-h3">What it adds up to</h2>
                <p className="cc-lede">Not a set of nicer screens, but one product.</p>
                <p className="ds-text-body">
                  Staff meet the same patterns whether they are booking a tee time or taking a
                  payment, and the next module will not need a new visual language.
                </p>
                <Chips items={['Point of Sale', 'Tee Sheet', 'Reservations']} />
              </Reveal>
            </GridItem>
          </Grid>
        </Container>
      </Section>
      <NextProjects currentId="clubcore" />
    </article>
  )
}

export default ProjectTwo
