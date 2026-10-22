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

const ASSET_PATH = '/images/projects/clubcore'

const SECTIONS = [
  { id: 'overview', label: 'Overview' },
  { id: 'pos', label: 'Point of Sale' },
  { id: 'tee-sheet', label: 'Tee Sheet' },
  { id: 'design-system', label: 'Design System' },
  { id: 'outcome', label: 'Closing' },
]

const PLATFORM_MODULES = [
  'Dashboard - reporting & analytics',
  'Point of Sale - transaction interface',
  'Tee Sheet - daily schedule, dual-course view',
  'Event Calendar - operational scheduling',
  'Memberships, reservations and other operational workflows',
]

const POS_ISSUES = [
  {
    label: '01 · Top navigation bar + category strip',
    friction: 'High friction',
    title: 'Fragmented Navigation',
    body: 'Users must process the primary navigation, product categories, and quick menu simultaneously - creating unnecessary decision-making before a transaction can even begin.',
    principle: 'Reduce cognitive load through clear information hierarchy.',
  },
  {
    label: '02 · Product catalogue - left panel',
    friction: 'High friction',
    title: 'Weak Product Hierarchy',
    body: 'Every product tile carries similar visual weight regardless of purchase frequency. Bright colours appear arbitrary, making it harder to identify frequently used items at a glance.',
    principle: 'Visual hierarchy & recognition over recall.',
  },
  {
    label: '03 · Left product catalogue',
    friction: 'Medium friction',
    title: 'Inefficient Use of Screen Real Estate',
    body: 'The catalogue contains excessive whitespace between categories, forcing users to scroll more while displaying fewer products at once - reducing overall scanning efficiency.',
    principle: 'Efficient use of screen real estate.',
  },
  {
    label: '04 · Bottom-right checkout section',
    friction: 'High friction',
    title: 'Checkout Panel Lacks Clear Hierarchy',
    body: 'Actions, totals, discounts, tax settings, payment methods, and notes are compressed into one area without clear grouping - users must scan multiple controls before completing a payment.',
    principle: 'Group related information to reduce visual search.',
  },
  {
    label: '05 · Action buttons - Save, Receipt, Pay, etc.',
    friction: 'High friction',
    title: 'Primary Actions Compete Equally',
    body: 'High-frequency actions share similar size, colour, and emphasis with secondary ones, making it harder to identify the next logical step during checkout.',
    principle: 'Progressive disclosure & visual hierarchy.',
  },
  {
    label: '06 · Entire interface',
    friction: 'Medium friction',
    title: 'Visual Noise from Inconsistent Components',
    body: 'Multiple colours, borders, button styles, and icon treatments compete for attention throughout. The lack of a unified visual language increases cognitive effort on every interaction.',
    principle: 'Consistency & standards.',
  },
]

const POS_DECISIONS = [
  {
    tag: 'Decision 01 · Typography',
    title: 'Three-Level Typographic Hierarchy',
    why: 'Category labels, item names, and prices shared identical visual weight - forcing staff to read every element rather than scan the most relevant one during a transaction.',
    benefit: 'Staff locate the right item faster - fewer reading errors during peak service.',
  },
  {
    tag: 'Decision 02 · Info Architecture',
    title: 'Persistent Quick Menu for High-Frequency SKUs',
    why: 'The 20 most-ordered items were buried equally deep inside category grids - every transaction started with the same navigation hunt regardless of how common the item was.',
    benefit: 'Most orders complete without navigating into categories at all.',
  },
  {
    tag: 'Decision 03 · Visual Separation',
    title: 'Distinct Active-Order Zone',
    why: 'The order-in-progress column used the same typographic treatment and surface colour as the browse panel - staff lost context of whether they were building an order or navigating the menu.',
    benefit: 'Fewer accidental panel switches and mid-transaction navigation errors.',
  },
  {
    tag: 'Decision 04 · Spacing',
    title: 'Consistent 8px Spacing Grid',
    why: "Ad-hoc padding created uneven rhythms across all panels - elements that belonged together didn't feel connected, and distinct groups blurred into each other.",
    benefit: 'Cleaner groupings without additional visual dividers.',
  },
  {
    tag: 'Decision 05 · Interaction',
    title: 'Tiered Action Button Hierarchy',
    why: 'The primary payment CTA shared visual weight with secondary controls - staff slowed at exactly the moment speed mattered most, scanning for the right action at the close of every transaction.',
    benefit: 'Checkout completes faster - the next step is always visually obvious.',
  },
  {
    tag: 'Decision 06 · Scannability',
    title: 'Right-Aligned Mono Pricing Column',
    why: 'Price labels were scattered across each row, requiring a separate eye movement per item to assess the order total - a repeated cost across every high-volume session.',
    benefit: 'Order totals readable in a single downward scan.',
  },
]

const POS_OUTCOMES = [
  'Simplified Product Navigation - categories reorganised into a focused tab strip for less scanning, faster browsing.',
  'Faster Product Scanning - unified card style and consistent typography let staff locate items at a glance.',
  'Faster Visual Scanning - browsing and order management occupy distinct zones, one task, one focus.',
  'Clearer Checkout at a Glance - totals, discounts and payment actions grouped so the path to payment is obvious.',
  'Primary Actions Stand Out - the Pay CTA is immediately obvious; secondary actions step back without disappearing.',
  'Unified Component System - consistent buttons, inputs and spacing make every interaction predictable.',
]

const TEE_SHEET_CONSTRAINTS = [
  {
    title: 'Preserve Existing Workflows',
    body: 'Experienced staff were already familiar with the interaction patterns, so workflows remained unchanged.',
  },
  {
    title: 'Maintain Calendar Structure',
    body: "The scheduling layout was intentionally preserved to avoid disrupting users' mental models.",
  },
  {
    title: 'Keep Actions Familiar',
    body: 'Frequently used actions remained in expected locations while improving overall clarity.',
  },
  {
    title: 'Modernise Without Disruption',
    body: 'The focus was on improving readability, consistency and visual hierarchy without introducing behavioural changes.',
  },
]

const TEE_SHEET_DECISIONS = [
  {
    tag: 'Decision 01 · Clarity',
    title: 'Improved Information Clarity',
    why: 'Typography, spacing and component hierarchy were refined to make schedule information easier to scan at a glance - reducing the cognitive effort required to interpret a busy day.',
  },
  {
    tag: 'Decision 02 · Info Architecture',
    title: 'Reorganised Supporting Information',
    why: 'Heat Map and Rate Map were relocated to the right-side panel, reducing visual competition with the schedule grid while remaining easily accessible when needed.',
  },
  {
    tag: 'Decision 03 · Interaction',
    title: 'Clearer Reservation Entry Points',
    why: "Inline '+' actions were introduced within the Tee Sheet to make adding reservations more intuitive - visible exactly where staff need them, without changing the underlying workflow.",
  },
  {
    tag: 'Decision 04 · Design System',
    title: 'Consistent Visual Language',
    why: 'Updated components, colours and spacing aligned the Tee Sheet with the redesigned product, creating a more cohesive and predictable experience across modules.',
  },
  {
    tag: 'Decision 05 · Interface',
    title: 'Cleaner Operational Interface',
    why: 'Visual clutter was reduced through better spacing, alignment and component consistency - maintaining the same information density while making the interface feel calmer.',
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

const DESIGN_FOUNDATIONS = [
  {
    title: 'Type scale',
    body: 'Display and heading styles for clarity, a semibold heading weight, regular body text, and a mono caption style for metadata such as tee times.',
  },
  {
    title: 'Colour roles',
    body: 'Primary (Brand Green, Dark, Forest), Neutral (Ink, Paper), Success (Confirmed), Warning (Attention), and Error (Destructive) - each tied to a functional role, not a screen.',
  },
  {
    title: 'Spacing rhythm',
    body: 'A single 2/4/8/12/16/24/32px scale and a 4/8/12/16px border-radius scale applied consistently across every module.',
  },
]

const DESIGN_COMPONENTS = [
  'Button system - primary, secondary, and status actions (Pay, Export, Cancel, Reserve, Check-in)',
  'Status indicators - Active, Reserved, Cancelled, No Show, Checked In, Expired',
  'Data table - sortable columns with inline status chips',
  'Form controls - search, sort, and filter inputs shared across modules',
  'Information card - a compact summary pattern for reservations and charges',
]

const DESIGN_PRINCIPLES = [
  {
    title: 'Consistency',
    body: 'Reusable components create familiarity across different modules. Staff encounter the same patterns whether they are booking a tee time or processing a payment.',
  },
  {
    title: 'Hierarchy',
    body: 'Typography, spacing and colour guide users toward what matters most. Every screen has a clear reading order - no element competes unnecessarily for attention.',
  },
  {
    title: 'Scalability',
    body: 'Components are designed to work consistently across multiple product areas. Adding a new module does not require reinventing the visual language from scratch.',
  },
  {
    title: 'Clarity',
    body: 'Visual simplicity helps reduce cognitive load while preserving information density. Enterprise tools can be powerful and clear at the same time.',
  },
]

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
                Redesigning an enterprise platform for clarity, consistency &amp; scale.
              </h1>
              <p className="ds-text-body-large case-study__intro">
                A product-wide UX/UI redesign focused on modernising a desktop application used by
                golf clubs while preserving familiar workflows for daily operations.
              </p>
              <MetaRow
                className="case-study__meta"
                items={[
                  { label: 'Role', value: 'UX/UI Designer' },
                  { label: 'Project', value: 'Enterprise Product Redesign' },
                  { label: 'Platform', value: 'Enterprise Desktop Application' },
                  { label: 'Focus', value: 'Modernising without changing established workflows' },
                ]}
              />
            </GridItem>
            <GridItem span={6} className="case-study__hero-image">
              <Reveal>
                <ImageFrame
                  ratio="4:3"
                  radius="lg"
                  fit="cover"
                  src={`${ASSET_PATH}/07-event-calendar.png`}
                  alt="ClubCore event calendar showing golf league, banquet, and outing events across a month view"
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
                <h2 className="ds-text-h3">Understanding the product</h2>
                <p className="ds-text-body">
                  ClubCore is an enterprise desktop platform used by golf clubs to manage daily
                  operations - including tee sheet management, point of sale, memberships,
                  reservations, reporting, events, and other operational workflows. The redesign
                  focused on modernising the interface, improving clarity, and establishing a
                  consistent visual language while preserving familiar workflows for existing
                  users.
                </p>
                <Card padding="lg" className="case-study__callout">
                  <h4 className="ds-text-label">Platform overview</h4>
                  <ul className="case-study__list">
                    {PLATFORM_MODULES.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </Card>
                <Reveal>
                  <ImageFrame
                    ratio="16:9"
                    fit="contain"
                    src={`${ASSET_PATH}/06-dashboard-reporting.png`}
                    alt="ClubCore dashboard showing a sales chart, department breakdown, and gross sales by category"
                    caption="Dashboard - sales reporting and analytics across every department"
                  />
                </Reveal>
                <p className="ds-text-body">
                  The following sections focus on two representative redesigns - Point of Sale and
                  the Tee Sheet - that demonstrate the broader design approach applied throughout
                  the product.
                </p>
              </Reveal>

              <Divider />

              <Reveal as="section" id="pos" className="case-study__section">
                <h2 className="ds-text-h3">Designing for faster transactions</h2>
                <p className="ds-text-body">
                  Improving speed, clarity, and confidence in a high-frequency transaction
                  interface - without changing the existing workflow.
                </p>
                <p className="ds-text-body">
                  <strong>Why this mattered.</strong> The Point of Sale is one of the most
                  frequently used areas of the platform. Staff rely on it throughout the day to
                  complete transactions quickly and accurately. Even small usability improvements
                  have a significant impact on daily operations.
                </p>

                <h3 className="ds-text-label case-study__compare-label">
                  The problem - a high-pressure interface with no visual guidance
                </h3>
                <p className="ds-text-body">
                  Staff operating the POS during peak service periods faced a screen that treated
                  every element as equally important - making every transaction a manual scanning
                  exercise rather than an efficient workflow. Six UX issues were identified across
                  the interface.
                </p>
                <Reveal>
                  <ImageFrame
                    ratio="16:9"
                    fit="contain"
                    src={`${ASSET_PATH}/01-pos-before.png`}
                    alt="Before redesign: Point of Sale interface with inconsistent colours, weak hierarchy, and cluttered checkout panel"
                    caption="Before - UX audit of the Point of Sale interface, six usability issues identified"
                  />
                </Reveal>
                <Card padding="lg" className="case-study__callout">
                  <ul className="case-study__list">
                    {POS_ISSUES.map(({ label, friction, title, body, principle }) => (
                      <li key={title}>
                        <strong>
                          {label} - {title} ({friction}).
                        </strong>{' '}
                        {body}
                        <br />
                        <span className="case-study__source">UX principle: {principle}</span>
                      </li>
                    ))}
                  </ul>
                </Card>

                <h3 className="ds-text-label case-study__compare-label">
                  Design decisions - six changes, zero workflow disruption
                </h3>
                <p className="ds-text-body">
                  Every decision was bounded by a single constraint: no existing workflow could be
                  removed, renamed, or re-sequenced. All changes are visual and typographic - the
                  underlying data model is untouched.
                </p>
                <Card padding="lg" className="case-study__callout">
                  <ul className="case-study__list">
                    {POS_DECISIONS.map(({ tag, title, why, benefit }) => (
                      <li key={title}>
                        <strong>
                          {tag} - {title}.
                        </strong>{' '}
                        {why}
                        <br />
                        <span className="case-study__source">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </Card>

                <h3 className="ds-text-label case-study__compare-label">
                  The solution - one design language across the entire product
                </h3>
                <Reveal>
                  <CompareSlider
                    before={`${ASSET_PATH}/01-pos-before.png`}
                    after={`${ASSET_PATH}/02-pos-after.png`}
                    beforeAlt="Before redesign: Point of Sale interface with inconsistent colours, weak hierarchy, and cluttered checkout panel"
                    afterAlt="After redesign: ClubCore Point of Sale interface with a persistent quick menu, clear typographic hierarchy, and elevated Pay action"
                    caption="Before and after - the Point of Sale redesign, v5.0"
                  />
                </Reveal>
                <p className="ds-text-body">
                  Six targeted improvements applied consistently across the interface - same
                  workflow, substantially clearer experience.
                </p>
                <ul className="case-study__list">
                  {POS_OUTCOMES.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </Reveal>

              <Divider />

              <Reveal as="section" id="tee-sheet" className="case-study__section">
                <h2 className="ds-text-h3">Operational interface modernisation</h2>
                <p className="ds-text-body">
                  Modernising the Tee Sheet while preserving the familiar workflows that
                  experienced staff already relied on.
                </p>
                <p className="ds-text-body">
                  <strong>Context.</strong> The Tee Sheet is a core operational area of the
                  platform. Staff rely on it throughout the day to manage schedules, track
                  players, and perform time-sensitive actions - often under pressure. Rather than
                  changing how these tasks are performed, the redesign focused on improving
                  clarity, consistency, and the overall visual experience.
                </p>
                <Card padding="lg" className="case-study__callout">
                  <h4 className="ds-text-label">Design constraints - modernisation bounded by familiarity</h4>
                  <ul className="case-study__list">
                    {TEE_SHEET_CONSTRAINTS.map(({ title, body }) => (
                      <li key={title}>
                        <strong>{title}. </strong>
                        {body}
                      </li>
                    ))}
                  </ul>
                </Card>

                <h3 className="ds-text-label case-study__compare-label">
                  Design decisions - five refinements, same familiar workflow
                </h3>
                <Card padding="lg" className="case-study__callout">
                  <ul className="case-study__list">
                    {TEE_SHEET_DECISIONS.map(({ tag, title, why }) => (
                      <li key={title}>
                        <strong>
                          {tag} - {title}.
                        </strong>{' '}
                        {why}
                      </li>
                    ))}
                  </ul>
                </Card>

                <h3 className="ds-text-label case-study__compare-label">
                  The redesign - modernised, familiar, faster to use
                </h3>
                <Reveal>
                  <ImageFrame
                    ratio="16:9"
                    fit="contain"
                    src={`${ASSET_PATH}/04-tee-sheet-after.png`}
                    alt="Redesigned ClubCore Tee Sheet with colour-coded block types, simplified filter tabs, and a cleaner dual-course layout"
                    caption="Redesigned Tee Sheet, v5.0 - simplified filter tabs, inline reservation entry, colour-coded block types, and a cleaner dual-course layout"
                  />
                </Reveal>

                <p className="ds-text-body">
                  <strong>More than a booking interface.</strong> The Tee Sheet functions as a
                  full operational hub - staff use it to manage everything from individual
                  bookings to group events and course-wide instructions.
                </p>
                <p className="ds-text-body-small case-study__source">
                  Contextual actions: {TEE_SHEET_ACTIONS.join(' · ')}
                </p>
                <Reveal>
                  <ImageFrame
                    ratio="16:9"
                    fit="contain"
                    src={`${ASSET_PATH}/05-reservation-modal.png`}
                    alt="Tee time booking modal with structured player entry rows and a clear action hierarchy"
                    caption="Reservation entry - tee time booking modal with structured player entry and clear action hierarchy"
                  />
                </Reveal>
              </Reveal>

              <Divider />

              <Reveal as="section" id="design-system" className="case-study__section">
                <h2 className="ds-text-h3">Building a consistent design language</h2>
                <p className="ds-text-body">
                  As multiple modules were redesigned, consistency became just as important as
                  improving individual screens. Establishing a shared design language helped
                  create predictable interactions, improve readability, and maintain a cohesive
                  experience across the product.
                </p>

                <div className="case-study__compare case-study__compare--three">
                  {DESIGN_FOUNDATIONS.map(({ title, body }) => (
                    <div className="case-study__compare-col" key={title}>
                      <p className="ds-text-label case-study__compare-label">{title}</p>
                      <p className="ds-text-body">{body}</p>
                    </div>
                  ))}
                </div>

                <Card padding="lg" className="case-study__callout">
                  <h4 className="ds-text-label">
                    Reusable components - the same button, the same input, the same status chip
                  </h4>
                  <ul className="case-study__list">
                    {DESIGN_COMPONENTS.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </Card>

                <h3 className="ds-text-label case-study__compare-label">
                  Design principles - four ideas that guided every decision
                </h3>
                <ol className="case-study__list case-study__list--numbered">
                  {DESIGN_PRINCIPLES.map(({ title, body }) => (
                    <li key={title}>
                      <strong>{title}. </strong>
                      {body}
                    </li>
                  ))}
                </ol>
              </Reveal>

              <Divider />

              <Reveal as="section" id="outcome" className="case-study__section">
                <h2 className="ds-text-h3">Closing statement</h2>
                <p className="ds-text-body">
                  Rather than designing isolated screens, establishing a shared design language
                  ensured that every redesigned module felt like part of the same product - while
                  making future enhancements easier to scale.
                </p>
                <p className="ds-text-body-small case-study__source">
                  Applied across: Point of Sale · Tee Sheet · Reservations
                </p>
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
