import {
  Section,
  Container,
  Grid,
  GridItem,
  ImageFrame,
  Card,
  Divider,
  CaseStudyNav,
} from '../design-system'
import Reveal from '../components/Reveal.jsx'
import ReadingProgress from '../components/ReadingProgress.jsx'
import NextProjects from './NextProjects.jsx'
import './CaseStudy.css'
import './ValetLoop.css'

// Product screens are still to come - ImageFrame renders a neutral
// placeholder block wherever src is omitted. Drop files into
// /images/projects/valet-loop and add src props when they're ready.

const SECTIONS = [
  { id: 'complexity', label: 'The Complexity' },
  { id: 'contexts', label: 'Working Contexts' },
  { id: 'on-site', label: 'On Site' },
  { id: 'decisions', label: 'Decisions' },
  { id: 'outcome', label: 'Outcome' },
]

const ROLES = [
  { role: 'Super Admin', need: 'Platform-level visibility and control.' },
  { role: 'System Admin', need: 'Manage and oversee the service-company operation.' },
  { role: 'Regional Manager', need: 'Manage regions, jobsites, tasks and field execution.' },
  { role: 'HR', need: 'Manage employee, attendance and leave-related workflows.' },
  { role: 'Valet', need: 'Complete field service work and report observations or concerns.' },
  { role: 'Client Admin', need: 'Manage client-side service information and ownership.' },
  { role: 'Client RM / PM', need: 'Review, assign and resolve service-related issues.' },
  {
    role: 'Resident / Single User',
    need: 'Access and track services relevant to their community or account.',
  },
]

const CHALLENGES = [
  {
    title: 'Role complexity',
    body: 'Each role needed a different view of the same operation.',
  },
  {
    title: 'Workflow continuity',
    body: 'One piece of work could pass from the field to a manager to a client.',
  },
  {
    title: 'Information density',
    body: 'Operational users had to scan, compare and act on a lot at once.',
  },
  {
    title: 'Context of use',
    body: 'Desk users could take in more; field users needed fast, focused interactions.',
  },
]

const CONTEXTS = [
  {
    title: 'Web',
    body: 'Operational visibility, information-heavy workflows, management responsibilities and role-specific actions.',
  },
  {
    title: 'Mobile',
    body: 'Immediate service context, location and task information, quick updates and actions suited to field work.',
  },
]

const FLOW_BASE = '/images/projects/valet-loop/field-flow'

// The valet's time on site. `check` is what the product verifies at that
// step; `exception` is what happens when the check fails.
const FLOW_STEPS = [
  {
    title: 'Arrive',
    check: 'Task details and a jobsite map with its geofence.',
    exception: 'Outside the geofence, clock-in is blocked and the valet is told to move closer.',
  },
  {
    title: 'Clock in',
    check: 'A selfie, then a photo of the compactor bin.',
    exception: 'If the selfie cannot be verified, the valet is told how to retake it.',
  },
  {
    title: 'Scan',
    check: 'Scan the QR code at each location, then upload a photo.',
    exception:
      'If a scan fails, the valet can try again or report the issue. The manager is notified.',
  },
  {
    title: 'Clock out',
    check: 'Enabled only once every QR scan and task is complete.',
    exception: 'If a code cannot be scanned, the valet requests a manual clock-out with a reason.',
  },
]

const FLOW_SCREENS = [
  {
    label: 'Arrive',
    items: [
      { file: 'task-details-upcoming.png', alt: 'Task details screen for an upcoming task', caption: 'Task details' },
      { file: 'map-outside-geofence.png', alt: 'Jobsite map with the valet outside the geofence', caption: 'Distance to the jobsite' },
      { file: 'map-in-geofence-clock-in.png', alt: 'Jobsite map with the valet inside the geofence and Clock In enabled', caption: 'Inside the geofence' },
      { file: 'geofence-not-entered.png', alt: 'Geo-fence not entered message', caption: 'Outside the geofence' },
    ],
  },
  {
    label: 'Clock in',
    items: [
      { file: 'clock-in-selfie.png', alt: 'Selfie capture screen with instructions', caption: 'Selfie capture' },
      { file: 'clock-in-selfie-captured.jpg', alt: 'Captured selfie with retake and upload options', caption: 'Review before upload' },
      { file: 'clock-in-bin-captured.jpg', alt: 'Captured compactor bin photo with retake and upload options', caption: 'Compactor bin photo' },
      { file: 'clock-in-successful.png', alt: 'Clock-in successful message', caption: 'Clock-in confirmed' },
    ],
  },
  {
    label: 'Scan',
    items: [
      { file: 'qr-list-1-of-4.png', alt: 'List of four QR codes with one scanned', caption: 'Locations to scan' },
      { file: 'qr-scan-002.jpg', alt: 'QR scanning screen with instructions and a Report Issue link', caption: 'Scan, with help close by' },
      { file: 'qr-step-2-captured.jpg', alt: 'Step two of the scan, a captured photo of the area', caption: 'Step 2: photo' },
      { file: 'qr-list-3-of-4.png', alt: 'QR code list with three scanned and Clock Out still disabled', caption: 'Clock-out still locked' },
    ],
  },
  {
    label: 'When something goes wrong',
    items: [
      { file: 'qr-scan-failed.png', alt: 'QR scan failed message with Try Again and Report Issue', caption: 'Scan failed' },
      { file: 'report-issue-filled.png', alt: 'Report Issue form with issue, QR code, description and photos', caption: 'Report the issue' },
      { file: 'qr-list-issue-reported.png', alt: 'QR code list with a reported issue and a Manual Clock-Out link', caption: 'Manual clock-out appears' },
      { file: 'manual-clock-out-qr.png', alt: 'Request Manual Clock-Out form with reason, description and photo', caption: 'Manual clock-out request' },
    ],
  },
]

const DECISIONS = [
  {
    title: 'Keep the context with the decision',
    paragraphs: [
      'When someone reviews an issue, they need enough around it to approve or reject with confidence. So I kept the relevant issue details and the review actions in the same workflow, instead of sending people between screens to piece it together.',
      'The trade-off is a denser screen. I accepted it because fewer context switches mattered more.',
    ],
    alt: 'Valet Loop issue review screen with issue details and review actions together',
    caption: 'Issue review: details and actions in one place',
  },
  {
    title: 'Make operational data easy to scan',
    paragraphs: [
      'Operational users compare a lot of records, and tables compare better than cards. I used structured tables with search, filtering and clear status indicators, and placed actions next to the information they affect.',
      'Dense tables only work with strong hierarchy and spacing, so that is where most of the effort went. The same patterns repeat across modules, which keeps unfamiliar screens familiar.',
    ],
    alt: 'Valet Loop web table with search, filters and status indicators',
    caption: 'Operational tables: search, filters and status',
  },
  {
    title: "Adapt the product to the user's responsibility",
    paragraphs: [
      'Showing everyone the same interface would have meant showing most people things they did not need. I shaped each role around the information and actions relevant to its responsibility.',
      'The trade-off is that more role-specific experiences put more pressure on the shared patterns. They had to stay consistent for the product to feel like one system.',
    ],
    alt: 'Valet Loop screens for different roles side by side',
    caption: 'The same system, shaped by role',
  },
]

const OUTCOMES = [
  'Connected workflows across different roles.',
  'A clearer separation between field and desk-based experiences.',
  'Consistent interaction patterns across the product.',
]

const ROLE_NEEDS = Object.fromEntries(ROLES.map(({ role, need }) => [role, need]))

// tone: 'internal' (service company) | 'field' | 'client'
function RoleNode({ role, tone = 'internal' }) {
  return (
    <div className={`role-tree__node role-tree__node--${tone}`}>
      <p className="ds-text-label role-tree__role">{role}</p>
      <p className="ds-text-body-small role-tree__need">{ROLE_NEEDS[role]}</p>
    </div>
  )
}

function Connector() {
  return <span className="role-tree__line" aria-hidden="true" />
}

// Reporting chain from the platform owner down to residents. Regional
// Manager branches into HR (ends) and Valet, whose service work carries
// on into the client side.
function RoleHierarchy() {
  return (
    <figure className="role-tree">
      <div className="role-tree__chain">
        <RoleNode role="Super Admin" />
        <Connector />
        <RoleNode role="System Admin" />
        <Connector />
        <RoleNode role="Regional Manager" />
        <Connector />
      </div>
      <div className="role-tree__branch">
        <div className="role-tree__chain role-tree__col">
          <RoleNode role="HR" />
        </div>
        <div className="role-tree__chain role-tree__col">
          <RoleNode role="Valet" tone="field" />
          <Connector />
          <span className="ds-text-caption role-tree__step">Service work</span>
          <Connector />
          <RoleNode role="Client Admin" tone="client" />
          <Connector />
          <RoleNode role="Client RM / PM" tone="client" />
          <Connector />
          <RoleNode role="Resident / Single User" tone="client" />
        </div>
      </div>
      <figcaption className="role-tree__legend ds-text-caption">
        <span className="role-tree__key role-tree__key--internal">Service company</span>
        <span className="role-tree__key role-tree__key--field">Field</span>
        <span className="role-tree__key role-tree__key--client">Client side</span>
      </figcaption>
    </figure>
  )
}

function ValetLoop() {
  return (
    <article className="project-detail valet-loop case-study">
      <ReadingProgress />
      <Section spacing="lg" className="case-study__hero">
        <Container size="wide">
          <Grid columns={12} gap="lg" className="case-study__hero-grid">
            <GridItem span={6} className="case-study__hero-text">
              <p className="ds-text-label case-study__eyebrow">Field Service Management</p>
              <h1 className="ds-text-h1 case-study__title">
                One service ecosystem. Different ways of working.
              </h1>
              <p className="ds-text-body-large case-study__intro">
                ValetLoop connects field teams, operations, clients and residents through a shared
                service-management ecosystem. My challenge was to make their different workflows
                work together without treating every user the same.
              </p>
              <p className="ds-text-body case-study__source">
                Role: UX/UI Designer · Timeline: Nov 2024 – Mar 2025 · Platforms: Web + Mobile
              </p>
            </GridItem>
            <GridItem span={6} className="case-study__hero-image">
              <Reveal>
                <ImageFrame
                  ratio="4:3"
                  radius="lg"
                  fit="cover"
                  src="/images/projects/valet-loop/valet-loop-cover.webp"
                  alt="Valet Loop operations dashboard on a laptop alongside the mobile Services screen with trash collection and dog walking"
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
              <Reveal as="section" id="complexity" className="case-study__section">
                <h2 className="ds-text-h3">One service operation. Different responsibilities.</h2>
                <p className="ds-text-body">
                  Before I designed anything, I wanted to see who touches a single piece of service
                  work. It can start with a valet in the field, move to a regional manager, and end
                  with a client-side owner. Each of them needs something different from it.
                </p>
                <Reveal>
                  <RoleHierarchy />
                </Reveal>
                <p className="ds-text-body">
                  Four challenges came out of that map, and they were tied to each other.
                </p>
                <div className="vl-challenges">
                  {CHALLENGES.map(({ title, body }, index) => (
                    <div className="vl-challenges__item" key={title}>
                      <span className="ds-text-label vl-challenges__index">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <p className="ds-text-h4 vl-challenges__title">{title}</p>
                      <p className="ds-text-body-small vl-challenges__body">{body}</p>
                    </div>
                  ))}
                </div>
                <p className="ds-text-body">
                  Every role needed its own perspective, but the operation had to stay connected as
                  work moved between them. That tension is what I kept designing against.
                </p>
              </Reveal>

              <Divider />

              <Reveal as="section" id="contexts" className="case-study__section">
                <h2 className="ds-text-h3">The same service, experienced in different ways.</h2>
                <p className="ds-text-body">
                  A regional manager at a desk and a valet at a jobsite are looking at the same
                  service, but they are not doing the same job. So I stopped treating web and mobile
                  as one product at two sizes, and designed each around where the work happens.
                </p>
                <div className="vl-challenges">
                  {CONTEXTS.map(({ title, body }) => (
                    <div className="vl-challenges__item" key={title}>
                      <p className="ds-text-h4 vl-challenges__title">{title}</p>
                      <p className="ds-text-body-small vl-challenges__body">{body}</p>
                    </div>
                  ))}
                </div>
                <Reveal>
                  <ImageFrame
                    ratio="16:9"
                    fit="contain"
                    alt="Valet Loop web and mobile screens side by side"
                    caption="Web for oversight, mobile for the job in hand"
                  />
                </Reveal>
                <p className="ds-text-body">
                  Mobile shows less of the operation on purpose. It carries what a valet needs in
                  the moment and leaves the rest to the web.
                </p>
              </Reveal>

              <Divider />

              <Reveal as="section" id="on-site" className="case-study__section">
                <h2 className="ds-text-h3">Following the work from clock-in to clock-out.</h2>
                <p className="ds-text-body">
                  The valet's time on site is where the product meets the work most directly. I
                  mapped it as a flow before drawing any screens: arrive, clock in, scan each
                  location, clock out.
                </p>
                <ol className="vl-flow">
                  {FLOW_STEPS.map(({ title, check, exception }, index) => (
                    <li className="vl-flow__step" key={title}>
                      <span className="ds-text-label vl-challenges__index">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <p className="ds-text-h4 vl-challenges__title">{title}</p>
                      <p className="ds-text-body-small vl-challenges__body">{check}</p>
                      <p className="ds-text-body-small vl-flow__exception">
                        <span className="ds-text-label">If it fails</span>
                        {exception}
                      </p>
                    </li>
                  ))}
                </ol>
                <p className="ds-text-body">
                  Every step checks that the work really happened: the place, the person, the site
                  and then the completed tasks. The harder design question was what happens when a
                  check fails, because a broken QR code should not leave someone stuck on site.
                </p>
                {FLOW_SCREENS.map(({ label, items }) => (
                  <div className="vl-screens" key={label}>
                    <h3 className="ds-text-label case-study__compare-label vl-screens__label">
                      {label}
                    </h3>
                    <div className="vl-screens__grid">
                      {items.map(({ file, alt, caption }) => (
                        <ImageFrame
                          key={file}
                          ratio="auto"
                          fit="contain"
                          src={`${FLOW_BASE}/${file}`}
                          alt={alt}
                          caption={caption}
                        />
                      ))}
                    </div>
                  </div>
                ))}
                <p className="ds-text-body">
                  Clock-out stays locked until the work is done, and a reported issue is the way
                  around it: the valet explains what went wrong, attaches photos, and the manager
                  is notified and can review the manual clock-out request.
                </p>
              </Reveal>

              <Divider />

              <Reveal as="section" id="decisions" className="case-study__section">
                <h2 className="ds-text-h3">The decisions that shaped the experience.</h2>
                <p className="ds-text-body">Three decisions did most of the work.</p>
                {DECISIONS.map(({ title, paragraphs, alt, caption }, index) => (
                  <Card padding="lg" className="vl-decisions__card" key={title}>
                    <p className="ds-text-label vl-challenges__index">
                      {String(index + 1).padStart(2, '0')}
                    </p>
                    <h3 className="ds-text-h4 vl-decisions__title">{title}</h3>
                    {paragraphs.map((text) => (
                      <p className="ds-text-body" key={text}>
                        {text}
                      </p>
                    ))}
                    <ImageFrame ratio="16:9" fit="contain" alt={alt} caption={caption} />
                  </Card>
                ))}
              </Reveal>

              <Divider />

              <Reveal as="section" id="outcome" className="case-study__section">
                <h2 className="ds-text-h3">Designing how work moves through a product.</h2>
                <p className="ds-text-body">
                  Looking back, the design gave ValetLoop a structure that follows the work rather
                  than the org chart. These are design outcomes, not measured results.
                </p>
                <ul className="case-study__list">
                  {OUTCOMES.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <Card padding="lg" className="case-study__callout">
                  <h4 className="ds-text-label">What I took away</h4>
                  <p className="ds-text-body-large">
                    I learned to design how work moves through a product, not just how individual
                    screens look.
                  </p>
                </Card>
              </Reveal>
            </GridItem>
          </Grid>
        </Container>
      </Section>
      <NextProjects currentId="valet-loop" />
    </article>
  )
}

export default ValetLoop
