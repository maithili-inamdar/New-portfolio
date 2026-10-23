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
  'Starter Sheet',
  'Event Calendar',
  'Memberships & reservations',
]

// The six audit issues, grouped into the three things staff actually felt.
const POS_PROBLEMS = [
  {
    title: 'Nothing led the eye',
    body: 'Every tile, colour and button had the same weight, so staff had to scan everything just to find anything.',
  },
  {
    title: 'Space was wasted',
    body: 'Wide gaps between categories meant more scrolling and fewer products on screen.',
  },
  {
    title: 'Checkout was a pile',
    body: 'Totals, discounts, tax, payment and notes were crammed into one corner, and Pay looked like every other button.',
  },
]

const POS_CHANGES = [
  {
    title: 'A quick menu for the usual',
    body: 'I put the 20 most-ordered items one tap away, so most orders never have to enter a category.',
  },
  {
    title: 'Two zones, two jobs',
    body: 'I made browsing and the active order look different, so staff always know which one they are in.',
  },
  {
    title: 'Pay stands out',
    body: 'Checkout got one clear primary action and the rest stepped back, so the next move is obvious right when speed matters most.',
  },
]

const TEE_SHEET_CHANGES = [
  {
    title: 'Easier to scan',
    body: 'I refined the type, spacing and hierarchy so a busy day reads at a glance, at the same information density.',
  },
  {
    title: 'Extras step aside',
    body: 'I moved Heat Map and Rate Map into a right-hand panel. They are still close by, but no longer fighting the grid.',
  },
  {
    title: 'Booking where you look',
    body: 'I added inline "+" actions so a reservation starts right where staff are already looking, with no change to the workflow.',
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
    body: 'I set display and heading styles, regular body text, and a mono caption for details like tee times.',
  },
  {
    title: 'Colour',
    body: 'I gave every colour a job (brand, success, warning, error) instead of tying it to a screen.',
  },
  {
    title: 'Spacing',
    body: 'One spacing scale from 2 to 32px and one radius scale from 4 to 16px, used everywhere.',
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
                I redesigned the desktop software golf clubs use all day. The brief was to make it
                feel new without changing how anyone works.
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
                  ClubCore is the software behind everything a golf club does, from the first tee time to the
                  last bar tab. The people using it have done so for years, and they know it by
                  heart.
                </p>
                <p className="ds-text-body">
                  So when I took on the redesign, I knew the real challenge was not making it look
                  better. It was making it better without taking anything away from people who
                  already worked fast: modern, clear and consistent, with nothing out of place.
                </p>
                <p className="ds-text-body">It covers a lot of ground:</p>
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
                  I will walk you through two places where this played out: the register, and the tee
                  sheet.
                </p>
              </Reveal>

              <Divider />

              <Reveal as="section" id="pos" className="case-study__section">
                <h2 className="ds-text-h3">The register, mid-rush</h2>
                <p className="cc-lede">
                  Imagine the busiest hour of the day. There is a line at the counter, someone is
                  waiting on a drink, and the screen in front of you treats every button as
                  equally important.
                </p>
                <Reveal>
                  <ImageFrame
                    ratio="auto"
                    fit="contain"
                    src={`${ASSET_PATH}/01-pos-before.png`}
                    alt="Before redesign: Point of Sale interface with inconsistent colours, weak hierarchy, and cluttered checkout panel"
                    caption="Before: the original register screen"
                  />
                </Reveal>
                <p className="ds-text-body">
                  I audited it and found six problems. Looking closer, they came down to three.
                </p>
                <div className="case-study__compare case-study__compare--three">
                  {POS_PROBLEMS.map(({ title, body }) => (
                    <div className="case-study__compare-col" key={title}>
                      <p className="ds-text-label case-study__compare-label">{title}</p>
                      <p className="ds-text-body">{body}</p>
                    </div>
                  ))}
                </div>
                <Card padding="lg" className="case-study__callout">
                  <h4 className="ds-text-label">My one rule</h4>
                  <p className="ds-text-body">
                    Nothing could be removed, renamed or re-sequenced. I could change how the screen
                    looked, never how it worked, and the data underneath stayed untouched.
                  </p>
                </Card>

                <h3 className="ds-text-label case-study__compare-label">
                  So here is what I changed
                </h3>
                <Beats items={POS_CHANGES} />
                <p className="ds-text-body-small case-study__source">
                  Underneath, I added a three-level type scale, an 8px spacing grid and a
                  right-aligned price column, so an order total reads in one glance down.
                </p>
                <p className="ds-text-body">Here is the difference. Drag the handle to see it.</p>
                <Reveal>
                  <CompareSlider
                    before={`${ASSET_PATH}/01-pos-before.png`}
                    after={`${ASSET_PATH}/02-pos-after.png`}
                    beforeAlt="Before redesign: Point of Sale interface with inconsistent colours, weak hierarchy, and cluttered checkout panel"
                    afterAlt="After redesign: ClubCore Point of Sale interface with a persistent quick menu, clear typographic hierarchy, and elevated Pay action"
                    ratio="2250 / 1470"
                    caption="The register before and after (v5.0)"
                  />
                </Reveal>
              </Reveal>

              <Divider />

              <Reveal as="section" id="tee-sheet" className="case-study__section">
                <h2 className="ds-text-h3">The tee sheet: change less, say more</h2>
                <p className="cc-lede">
                  The tee sheet was the opposite kind of job. Staff know this screen cold, so I left
                  the layout, the calendar and the actions exactly where they were.
                </p>
                <p className="ds-text-body">
                  What I could work on was the surface: clarity, consistency and calm.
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
                  And it is more than a booking screen. It is where staff run the whole day from:
                </p>
                <Chips items={TEE_SHEET_ACTIONS} />
                <Reveal>
                  <ImageFrame
                    ratio="auto"
                    fit="contain"
                    src={`${ASSET_PATH}/05-reservation-modal.png`}
                    alt="Tee time booking modal with structured player entry rows and a clear action hierarchy"
                    caption="Reservation entry: structured player rows and a clear order of actions"
                  />
                </Reveal>
              </Reveal>

              <Divider />

              <Reveal as="section" id="design-system" className="case-study__section">
                <h2 className="ds-text-h3">Making many screens feel like one product</h2>
                <p className="cc-lede">
                  Somewhere around the second module, I realised that polishing screens one by one
                  would never add up to a product.
                </p>
                <p className="ds-text-body">So I started building the shared pieces underneath.</p>
                <div className="case-study__compare case-study__compare--three">
                  {FOUNDATIONS.map(({ title, body }) => (
                    <div className="case-study__compare-col" key={title}>
                      <p className="ds-text-label case-study__compare-label">{title}</p>
                      <p className="ds-text-body">{body}</p>
                    </div>
                  ))}
                </div>
                <p className="ds-text-body">
                  From there it was one button system, one set of status chips (Active, Reserved,
                  Cancelled, No Show, Checked In, Expired), one table, one set of form controls
                  and one information card, reused in every module.
                </p>
                <p className="ds-text-label case-study__compare-label">
                  Four ideas I kept coming back to
                </p>
                <Chips items={PRINCIPLES} />
              </Reveal>

              <Divider />

              <Reveal as="section" id="outcome" className="case-study__section">
                <h2 className="ds-text-h3">Where it landed</h2>
                <p className="cc-lede">I did not end up with nicer screens. I ended up with one product.</p>
                <p className="ds-text-body">
                  Whether staff are booking a tee time or taking a payment, they meet the same
                  patterns, and the next module will not need a new visual language.
                </p>
                <p className="ds-text-body-small case-study__source">Applied across</p>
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
