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
import NextProjects from './NextProjects.jsx'
import './CaseStudy.css'
import './ValetLoop.css'

// Only the hero visual exists so far - ImageFrame renders
// a neutral placeholder block wherever src is omitted. Drop files into
// /images/projects/valet-loop and add src props when they're ready.

const SECTIONS = [
  { id: 'overview', label: 'Overview' },
  { id: 'challenge', label: 'The Challenge' },
  { id: 'system', label: 'The System' },
  { id: 'workflow', label: 'Workflow' },
  { id: 'mobile', label: 'Mobile' },
  { id: 'web', label: 'Web' },
  { id: 'design-decisions', label: 'Design Decisions' },
  { id: 'design-system', label: 'Design System' },
  { id: 'outcome', label: 'Outcome' },
  { id: 'reflection', label: 'Reflection' },
]

const SCOPE = [
  'Service and jobsite management',
  'Workforce and employee workflows',
  'Scheduling and dispatching',
  'Client management and issue resolution',
  'Resident-facing service experiences',
  'Web and mobile product experiences',
]

const CHALLENGES = [
  {
    title: 'Role complexity',
    body: 'Each role needed a different view of the same operational system.',
  },
  {
    title: 'Workflow continuity',
    body: 'Work could move from a field worker to an internal manager and then to a client-side owner.',
  },
  {
    title: 'Information density',
    body: 'Operational users needed to scan, compare and act on large amounts of information.',
  },
  {
    title: 'Context of use',
    body: 'Desktop users could work with richer information, while field users needed fast, focused mobile interactions.',
  },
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

// tone matches the role hierarchy legend: field | internal | client
const WORKFLOW = [
  {
    stage: 'Capture',
    role: 'Valet',
    tone: 'field',
    body: 'Create an observation or concern with the relevant category, title, description and supporting evidence.',
  },
  {
    stage: 'Review',
    role: 'Regional Manager / System Admin',
    tone: 'internal',
    body: 'Review the submission and decide whether it should be approved, rejected or moved to the next operational step.',
  },
  {
    stage: 'Client visibility',
    role: 'Client Admin / Client RM',
    tone: 'client',
    body: 'Make the approved issue visible to the relevant client-side users.',
  },
  {
    stage: 'Assign',
    role: 'Client Admin / PM',
    tone: 'client',
    body: 'Categorize the issue and assign ownership for the next action.',
  },
  {
    stage: 'Resolve',
    role: 'Client PM / responsible team',
    tone: 'client',
    body: 'Take action, update the issue and move it toward resolution.',
  },
]

const WORKFLOW_PRESERVES = [
  { title: 'Ownership', body: 'Who is responsible for the next step.' },
  { title: 'Context', body: 'What happened and where it happened.' },
  { title: 'Status', body: 'Where the issue currently sits in the process.' },
  { title: 'Visibility', body: 'Which role should see or act on the information.' },
  { title: 'Next action', body: 'What the current user needs to do.' },
]

const MOBILE_PRIORITIES = [
  'Surface current service and status early.',
  'Keep location and jobsite context close to the task.',
  'Make service information scannable in the field.',
  'Support quick updates and issue reporting.',
  'Use mobile patterns that reduce unnecessary navigation.',
]

const WEB_ROLES = [
  {
    title: 'Regional Manager',
    body: 'The Regional Manager experience brings jobsites, operational status and field context into one place so regional work can be monitored and acted on.',
  },
  {
    title: 'Super Admin / System Admin',
    body: 'At the platform and operational level, the interface provides broader visibility across the entities, workflows and service information being managed.',
  },
  {
    title: 'HR',
    body: 'HR workflows focus on people-related information such as employee records, attendance and leave rather than service execution itself.',
  },
  {
    title: 'Client team',
    body: 'Client-side workflows shift the focus from internal operations to service visibility, ownership and resolution.',
  },
]

const OPERATIONAL_PATTERNS = [
  'Clear hierarchy between summary and detail.',
  'Tables for structured, comparable data.',
  'Search and filtering for large datasets.',
  'Status indicators for workflow progression.',
  'Contextual actions near affected information.',
  'Consistent layouts across modules.',
]

const DECISIONS = [
  {
    title: 'Preserve workflow context',
    problem: 'Users reviewing an issue needed enough context to make a decision.',
    decision: 'Keep relevant issue details and review actions within the same workflow.',
    why: 'Reduces unnecessary navigation and preserves context during approval or rejection.',
    tradeoff: 'The screen carries more information, but the user has fewer context switches.',
  },
  {
    title: 'Make operational data scannable',
    problem: 'Users need to scan and compare operational records quickly.',
    decision: 'Use structured tables with search, filtering and clear status information.',
    why: 'Tables support comparison better than cards for high-volume operational data.',
    tradeoff: 'The interface becomes information-dense, so hierarchy and spacing become critical.',
  },
  {
    title: 'Adapt information to the role',
    problem:
      'Different users interact with the same operational system but have different responsibilities.',
    decision:
      'Prioritize role-specific information and actions instead of exposing the same interface to everyone.',
    why: 'Reduces irrelevant information and makes the next action clearer.',
    tradeoff: 'More role-specific experiences require stronger consistency in shared patterns.',
  },
  {
    title: 'Design for field context',
    problem:
      'Field users cannot interact with the product in the same way as desk-based operational users.',
    decision: 'Prioritize immediate service, location and task context on mobile.',
    why: 'Supports quick action while users are performing work in the field.',
    tradeoff: 'Mobile surfaces less operational information and relies on focused task flows.',
  },
]

const DESIGN_PATTERNS = [
  'Navigation and sidebar patterns',
  'Tables, filters and search',
  'Forms and validation',
  'Status and workflow states',
  'Cards and summary metrics',
  'Maps and geofencing',
  'Buttons and action hierarchy',
  'Mobile service and status components',
]

const OUTCOME_THEMES = [
  'Connected workflows across different user roles.',
  'Clearer separation between field and desk-based experiences.',
  'Consistent interaction patterns across a growing product.',
  'Role-specific information and actions within a shared product ecosystem.',
]

const TAKEAWAYS = [
  'Model the system before designing individual screens.',
  'Treat role and permission differences as UX problems, not only technical requirements.',
  'Design for the context in which the work happens - not just for the device.',
  'Use reusable patterns to maintain consistency as product complexity grows.',
  'Make every screen prove a user need, workflow requirement or design decision.',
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

// Lanes the issue passes through, in order. Each stage in WORKFLOW
// belongs to the lane matching its tone.
const WORKFLOW_LANES = [
  { tone: 'field', label: 'Field' },
  { tone: 'internal', label: 'Service company' },
  { tone: 'client', label: 'Client side' },
]

// Observation/concern journey grouped by lane, with an explicit
// handoff marker wherever the issue crosses into the next lane - the
// handoffs are the story, not the individual stages.
function WorkflowDiagram() {
  return (
    <figure className="workflow">
      {WORKFLOW_LANES.map(({ tone, label }, laneIndex) => {
        const nextLane = WORKFLOW_LANES[laneIndex + 1]
        return (
          <div key={tone}>
            <div className={`workflow__lane workflow__lane--${tone}`}>
              <p className="ds-text-label workflow__lane-label">{label}</p>
              <ol className="workflow__stages">
                {WORKFLOW.filter((step) => step.tone === tone).map(({ stage, role, body }) => {
                  const number = WORKFLOW.findIndex((step) => step.stage === stage) + 1
                  return (
                    <li className="workflow__stage" key={stage}>
                      <span className="workflow__index ds-text-label" aria-hidden="true">
                        {String(number).padStart(2, '0')}
                      </span>
                      <div className="workflow__card">
                        <span className="ds-text-caption workflow__role">{role}</span>
                        <h3 className="ds-text-h4 workflow__title">{stage}</h3>
                        <p className="ds-text-body-small workflow__body">{body}</p>
                      </div>
                    </li>
                  )
                })}
              </ol>
            </div>
            {nextLane && (
              <p className="ds-text-caption workflow__handoff">
                <span className="workflow__handoff-arrow" aria-hidden="true">
                  ↓
                </span>
                Handoff to {nextLane.label.toLowerCase()}
              </p>
            )}
          </div>
        )
      })}
    </figure>
  )
}

function ValetLoop() {
  return (
    <article className="project-detail valet-loop case-study">
      <Section spacing="lg" className="case-study__hero">
        <Container size="wide">
          <Grid columns={12} gap="lg" className="case-study__hero-grid">
            <GridItem span={6} className="case-study__hero-text">
              <p className="ds-text-label case-study__eyebrow">
                Field Service Management · Web + Mobile
              </p>
              <h1 className="ds-text-h1 case-study__title">
                Designing a multi-role field-service ecosystem
              </h1>
              <p className="ds-text-body-large case-study__intro">
                Valet Loop connects field workers, operations teams, clients and residents through
                one service-management ecosystem.
              </p>
              <p className="ds-text-body case-study__source">
                UX/UI Designer · Nov 2024 – Mar 2025 · Web + Mobile
              </p>
            </GridItem>
            <GridItem span={6} className="case-study__hero-image">
              <Reveal>
                <ImageFrame
                  ratio="4:3"
                  radius="lg"
                  fit="cover"
                  src="/images/projects/valet-loop/ValetLoop Image.png"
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
              <CaseStudyNav sections={SECTIONS} backHref="/work" backLabel="Back to work" />
            </GridItem>

            <GridItem span={9} className="case-study__content">
              <Reveal as="section" id="overview" className="case-study__section">
                <h2 className="ds-text-h3">A service operation with many moving parts</h2>
                <p className="ds-text-body">
                  Valet Loop supports doorstep service operations for multifamily communities. The
                  platform brings together the people, locations, schedules, tasks and service
                  information needed to deliver those services consistently.
                </p>
                <p className="ds-text-body">
                  The product spans multiple roles and environments - from administrators and
                  regional managers working on desktop to field workers and residents using mobile
                  experiences.
                </p>
                <p className="ds-text-body">
                  My focus was to translate this operational complexity into clear, role-specific
                  workflows while maintaining a consistent product experience across the
                  ecosystem.
                </p>
                <Card padding="lg" className="case-study__callout">
                  <h4 className="ds-text-label">What I worked across</h4>
                  <ul className="case-study__list">
                    {SCOPE.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </Card>
                <Card padding="lg" className="case-study__callout">
                  <h4 className="ds-text-label">The product in one sentence</h4>
                  <p className="ds-text-body-large">
                    Valet Loop connects field execution, operational management, client
                    communication and resident-facing services within one service-management
                    ecosystem.
                  </p>
                </Card>
              </Reveal>

              <Divider />

              <Reveal as="section" id="challenge" className="case-study__section">
                <h2 className="ds-text-h3">
                  The complexity was in the workflow, not the number of screens
                </h2>
                <p className="ds-text-body">
                  As the product expanded across operations, workforce management, client
                  communication and resident services, the design challenge became increasingly
                  interconnected. Different users needed different information, actions and levels
                  of visibility - while the underlying service process still had to remain
                  coherent.
                </p>
                <h3 className="ds-text-label case-study__compare-label">
                  Four connected challenges
                </h3>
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
                <Card padding="lg" className="case-study__callout">
                  <h4 className="ds-text-label">Design question</h4>
                  <p className="ds-text-body-large">
                    How might we create a consistent service-management experience while adapting
                    information, actions and interaction patterns to each role and working
                    environment?
                  </p>
                </Card>
              </Reveal>

              <Divider />

              <Reveal as="section" id="system" className="case-study__section">
                <h2 className="ds-text-h3">One service operation, different perspectives</h2>
                <p className="ds-text-body">
                  The same service operation looks very different depending on who is using the
                  product. A regional manager needs operational visibility, a valet needs immediate
                  field context, a client team needs accountability, and a resident needs a simple
                  service experience.
                </p>
                <p className="ds-text-body">
                  Instead of treating these as separate products, I approached them as connected
                  experiences within the same operational ecosystem.
                </p>
                <Reveal>
                  <RoleHierarchy />
                </Reveal>
                <h3 className="ds-text-label case-study__compare-label">The system model</h3>
                <p className="ds-text-body">
                  The experience was structured around responsibility: what each role needs to see,
                  what each role is allowed to do, and what information needs to travel with the
                  work as it moves through the system.
                </p>
              </Reveal>

              <Divider />

              <Reveal as="section" id="workflow" className="case-study__section">
                <h2 className="ds-text-h3">One issue, multiple roles, one connected workflow</h2>
                <p className="ds-text-body">
                  One of the clearest examples of the system thinking behind Valet Loop is the way
                  a field observation or concern can move across different roles.
                </p>
                <Reveal>
                  <WorkflowDiagram />
                </Reveal>
                <p className="ds-text-body">
                  This workflow became a useful lens for the product because it forced each screen
                  to answer a simple question: what does this user need to know or do next?
                </p>
                <Card padding="lg" className="case-study__callout">
                  <h4 className="ds-text-label">What the workflow had to preserve</h4>
                  <ul className="case-study__list">
                    {WORKFLOW_PRESERVES.map(({ title, body }) => (
                      <li key={title}>
                        <strong>{title}. </strong>
                        {body}
                      </li>
                    ))}
                  </ul>
                </Card>
              </Reveal>

              <Divider />

              <Reveal as="section" id="mobile" className="case-study__section">
                <h2 className="ds-text-h3">
                  Designing for users who are moving, not sitting at a desk
                </h2>
                <p className="ds-text-body">
                  The mobile experience had a different job from the administrative web interfaces.
                  Field users needed to understand their current work quickly, access relevant
                  location and service context, and complete actions without navigating through a
                  desktop-style information structure.
                </p>
                <Card padding="lg" className="case-study__callout">
                  <h4 className="ds-text-label">Mobile design priorities</h4>
                  <ul className="case-study__list">
                    {MOBILE_PRIORITIES.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </Card>
                <p className="ds-text-body">
                  The mobile experience prioritizes the information needed during service execution
                  rather than exposing the full operational complexity of the platform.
                </p>
                <Reveal>
                  <ImageFrame
                    ratio="16:9"
                    fit="contain"
                    alt="Valet Loop mobile screens for field service execution"
                    caption="Mobile field experience"
                  />
                </Reveal>
              </Reveal>

              <Divider />

              <Reveal as="section" id="web" className="case-study__section">
                <h2 className="ds-text-h3">The interface changes with the user's responsibility</h2>
                <p className="ds-text-body">
                  The web product had to support users who make operational decisions, manage
                  people, oversee jobsites and communicate with clients. Rather than giving every
                  role the same dashboard, I structured the experience around the information and
                  actions relevant to each role.
                </p>
                <div className="vl-challenges">
                  {WEB_ROLES.map(({ title, body }) => (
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
                    alt="Role-based Valet Loop web screens"
                    caption="Role-based web experiences"
                  />
                </Reveal>

                <h3 className="ds-text-label case-study__compare-label">
                  Operational information design
                </h3>
                <p className="ds-text-body">
                  Valet Loop contains information-heavy workflows where the goal is not to remove
                  complexity, but to make the complexity easier to scan and act on.
                </p>
                <ul className="case-study__list">
                  {OPERATIONAL_PATTERNS.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <p className="ds-text-body">
                  The design separates information users need to scan from information they need to
                  act on, reducing the effort required to find the next relevant decision.
                </p>
              </Reveal>

              <Divider />

              <Reveal as="section" id="design-decisions" className="case-study__section">
                <h2 className="ds-text-h3">The decisions behind the interface</h2>
                <div className="vl-decisions">
                  {DECISIONS.map(({ title, problem, decision, why, tradeoff }, index) => (
                    <Card padding="lg" className="vl-decisions__card" key={title}>
                      <p className="ds-text-label vl-challenges__index">
                        {String(index + 1).padStart(2, '0')}
                      </p>
                      <h3 className="ds-text-h4 vl-decisions__title">{title}</h3>
                      <dl className="vl-decisions__rows">
                        <dt className="ds-text-label">Problem</dt>
                        <dd className="ds-text-body-small">{problem}</dd>
                        <dt className="ds-text-label">Decision</dt>
                        <dd className="ds-text-body-small">{decision}</dd>
                        <dt className="ds-text-label">Why</dt>
                        <dd className="ds-text-body-small">{why}</dd>
                        <dt className="ds-text-label">Trade-off</dt>
                        <dd className="ds-text-body-small">{tradeoff}</dd>
                      </dl>
                    </Card>
                  ))}
                </div>
              </Reveal>

              <Divider />

              <Reveal as="section" id="design-system" className="case-study__section">
                <h2 className="ds-text-h3">
                  Consistency across multiple roles, workflows and platforms
                </h2>
                <p className="ds-text-body">
                  With multiple portals and workflows, reusable patterns helped keep the experience
                  coherent while allowing individual roles to have different information and
                  actions.
                </p>
                <Card padding="lg" className="case-study__callout">
                  <h4 className="ds-text-label">Reusable patterns</h4>
                  <ul className="case-study__list">
                    {DESIGN_PATTERNS.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </Card>
                <p className="ds-text-body">
                  The design system was not a separate visual exercise. It became a way to maintain
                  consistency across a product with different portals, workflows and levels of
                  information density.
                </p>
              </Reveal>

              <Divider />

              <Reveal as="section" id="outcome" className="case-study__section">
                <h2 className="ds-text-h3">What the design achieved</h2>
                <p className="ds-text-body">
                  The resulting experience established a consistent product language across
                  multiple roles and connected field execution, operational management and
                  client-side resolution within one service ecosystem.
                </p>
                <p className="ds-text-body">
                  Rather than designing isolated screens for different users, the product was
                  structured around the movement of work through the system - from service
                  execution to review, ownership and resolution.
                </p>
                <Card padding="lg" className="case-study__callout">
                  <h4 className="ds-text-label">Outcome themes</h4>
                  <ul className="case-study__list">
                    {OUTCOME_THEMES.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </Card>
              </Reveal>

              <Divider />

              <Reveal as="section" id="reflection" className="case-study__section">
                <h2 className="ds-text-h3">
                  I learned to design how work moves through a product - not just how individual
                  screens look
                </h2>
                <p className="ds-text-body">
                  The biggest shift for me was moving from designing screens to designing how work
                  moves through a product - who acts, what they need to know, and what happens
                  next.
                </p>
                <p className="ds-text-body">
                  Valet Loop reinforced that enterprise UX is often about making complexity
                  understandable rather than trying to remove complexity entirely. The quality of
                  the experience depends on how well roles, permissions, information and actions
                  connect across the workflow.
                </p>
                <h3 className="ds-text-label case-study__compare-label">What I took away</h3>
                <ol className="case-study__list case-study__list--numbered">
                  {TAKEAWAYS.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ol>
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
