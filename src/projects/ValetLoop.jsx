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

// No Valet Loop visuals are used on this page yet - ImageFrame renders
// a neutral placeholder block wherever src is omitted. Drop files into
// /images/projects/valet-loop and add src props when they're ready.

const SECTIONS = [
  { id: 'overview', label: 'Overview' },
  { id: 'ecosystem', label: 'Product Ecosystem' },
  { id: 'challenge', label: 'UX Challenge' },
  { id: 'approach', label: 'Approach' },
  { id: 'core-workflow', label: 'Core Workflow' },
  { id: 'field-experience', label: 'Field Experience' },
  { id: 'role-based-web', label: 'Role-based Web' },
  { id: 'operational-ux', label: 'Operational UX' },
  { id: 'design-decisions', label: 'Design Decisions' },
  { id: 'responsive', label: 'Responsive Thinking' },
  { id: 'design-system', label: 'Design System' },
  { id: 'collaboration', label: 'Collaboration' },
  { id: 'constraints', label: 'Constraints' },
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

const PROCESS = [
  'Understand the roles, responsibilities and service context.',
  'Map the key workflows and handoffs between roles.',
  'Translate those workflows into information architecture and navigation.',
  'Design role-specific experiences for web and mobile.',
  'Define reusable interaction and UI patterns across the product.',
  'Iterate on flows and interfaces based on feedback from the business owner.',
]

const WORKFLOW = [
  {
    stage: 'Capture',
    role: 'Valet',
    body: 'Create an observation/concern with category, title, description and supporting details.',
  },
  {
    stage: 'Review',
    role: 'Regional Manager / System Admin',
    body: 'Review the submission and decide whether to approve, reject or move it forward.',
  },
  {
    stage: 'Client visibility',
    role: 'Client Admin / Client RM',
    body: 'Make the approved issue visible to the relevant client-side users.',
  },
  {
    stage: 'Assign',
    role: 'Client Admin / PM',
    body: 'Categorize the issue and assign ownership to the responsible person.',
  },
  {
    stage: 'Resolve',
    role: 'Client PM / responsible team',
    body: 'Take action, update the issue and move it toward resolution.',
  },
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
    title: 'Super Admin',
    body: 'At the platform level, the interface provides broader visibility across the operational system and the entities being managed.',
  },
  {
    title: 'HR',
    body: 'HR workflows focus on people-related information such as employee records, attendance and leave rather than service execution itself.',
  },
  {
    title: 'Client Admin / Client team',
    body: 'Client-side workflows shift the focus from internal operations to service visibility, ownership and resolution.',
  },
]

const OPERATIONAL_PATTERNS = [
  'Clear hierarchy between summary information and detailed records.',
  'Tables for structured data that users need to compare.',
  'Search and filtering for large datasets.',
  'Status indicators for workflow progression.',
  'Contextual actions placed close to the information they affect.',
  'Consistent layouts so users do not have to relearn patterns across modules.',
]

const DECISIONS = [
  {
    tag: 'Decision 01 · Workflow context',
    problem: 'Users reviewing an issue needed enough context to make a decision.',
    decision: 'Keep the relevant issue details and review actions within the same workflow.',
    why: 'This reduces unnecessary navigation and preserves context during approval/rejection.',
    tradeoff: 'The screen carries more information, but the user has fewer context switches.',
  },
  {
    tag: 'Decision 02 · Operational tables',
    problem: 'Users need to scan and compare operational records quickly.',
    decision: 'Use structured tables with search, filtering and clear status information.',
    why: 'Tables support comparison better than card-based layouts for high-volume operational data.',
    tradeoff: 'The interface is information-dense, so hierarchy and spacing become critical.',
  },
]

const DESIGN_PATTERNS = [
  'Navigation and sidebar patterns',
  'Tables, filters and search',
  'Forms and validation',
  'Status and workflow states',
  'Cards and summary metrics',
  'Maps / geofencing',
  'Buttons and action hierarchy',
  'Mobile service/status components',
]

const CONSTRAINTS = [
  'Multiple roles with different permissions.',
  'Large amounts of operational data.',
  'Different needs between office-based and field-based users.',
  'Connected workflows across multiple portals.',
  'Existing business rules and operational processes.',
  'Need for consistency across a growing product.',
]

const TAKEAWAYS = [
  'Model the system before designing individual screens.',
  'Treat role and permission differences as UX problems, not only technical requirements.',
  'Design for the context in which the work happens - not just for the device.',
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
                  alt="Valet Loop desktop screen paired with a mobile screen"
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
              <Card padding="lg" className="case-study__callout">
                <p className="ds-text-body-large">
                  The challenge was not simply designing multiple interfaces. It was creating a
                  connected system in which different users could complete their part of the
                  service workflow without losing context.
                </p>
              </Card>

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
              </Reveal>

              <Divider />

              <Reveal as="section" id="ecosystem" className="case-study__section">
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
                <div className="case-study__compare">
                  {CHALLENGES.map(({ title, body }) => (
                    <div className="case-study__compare-col" key={title}>
                      <p className="ds-text-label case-study__compare-label">{title}</p>
                      <p className="ds-text-body">{body}</p>
                    </div>
                  ))}
                </div>
                <Card padding="lg" className="case-study__callout">
                  <h4 className="ds-text-label">Problem statement</h4>
                  <p className="ds-text-body">
                    How might we create a consistent service-management experience while adapting
                    information, actions and interaction patterns to each role and working
                    environment?
                  </p>
                </Card>
              </Reveal>

              <Divider />

              <Reveal as="section" id="approach" className="case-study__section">
                <h2 className="ds-text-h3">I started with the service system, not the screens</h2>
                <p className="ds-text-body">
                  Before treating individual screens as design problems, I looked at how work moved
                  through the product: who initiated an action, who reviewed it, who received it,
                  who owned the next step, and what information needed to remain available at each
                  handoff.
                </p>
                <h3 className="ds-text-label case-study__compare-label">
                  My design process for this project
                </h3>
                <ol className="case-study__list case-study__list--numbered">
                  {PROCESS.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ol>
              </Reveal>

              <Divider />

              <Reveal as="section" id="core-workflow" className="case-study__section">
                <h2 className="ds-text-h3">One issue, multiple roles, one connected workflow</h2>
                <p className="ds-text-body">
                  One of the clearest examples of the system thinking behind Valet Loop is the way
                  a field observation or concern can move across different roles.
                </p>
                <Card padding="lg" className="case-study__callout">
                  <ol className="case-study__list case-study__list--numbered">
                    {WORKFLOW.map(({ stage, role, body }) => (
                      <li key={stage}>
                        <strong>{stage}</strong>{' '}
                        <span className="case-study__source">· {role}</span>
                        <br />
                        {body}
                      </li>
                    ))}
                  </ol>
                </Card>
                <Reveal>
                  <ImageFrame
                    ratio="16:9"
                    fit="contain"
                    alt="Observation/concern journey from valet capture through review, client visibility, assignment and resolution"
                    caption="Capture → Review → Client visibility → Assign → Resolve"
                  />
                </Reveal>
                <p className="ds-text-body">
                  This workflow became a useful lens for the product because it forced each screen
                  to answer a simple question: what does this user need to know or do next?
                </p>
              </Reveal>

              <Divider />

              <Reveal as="section" id="field-experience" className="case-study__section">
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
                  <h4 className="ds-text-label">Design priorities</h4>
                  <ul className="case-study__list">
                    {MOBILE_PRIORITIES.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </Card>
                <Reveal>
                  <ImageFrame
                    ratio="16:9"
                    fit="contain"
                    alt="Valet Loop mobile screens for field service execution"
                    caption="The mobile experience prioritizes the information needed during service execution rather than exposing the full operational complexity of the platform."
                  />
                </Reveal>
              </Reveal>

              <Divider />

              <Reveal as="section" id="role-based-web" className="case-study__section">
                <h2 className="ds-text-h3">The interface changes with the user's responsibility</h2>
                <p className="ds-text-body">
                  The web product had to support users who make operational decisions, manage
                  people, oversee jobsites and communicate with clients. Rather than giving every
                  role the same dashboard, I structured the experience around the information and
                  actions relevant to each role.
                </p>
                <div className="case-study__compare">
                  {WEB_ROLES.map(({ title, body }) => (
                    <div className="case-study__compare-col" key={title}>
                      <p className="ds-text-label case-study__compare-label">{title}</p>
                      <p className="ds-text-body">{body}</p>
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
              </Reveal>

              <Divider />

              <Reveal as="section" id="operational-ux" className="case-study__section">
                <h2 className="ds-text-h3">Making dense operational information actionable</h2>
                <p className="ds-text-body">
                  Valet Loop contains information-heavy workflows where the goal is not to remove
                  complexity, but to make the complexity easier to scan and act on.
                </p>
                <Card padding="lg" className="case-study__callout">
                  <h4 className="ds-text-label">Patterns I used across operational screens</h4>
                  <ul className="case-study__list">
                    {OPERATIONAL_PATTERNS.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </Card>
                <Reveal>
                  <ImageFrame
                    ratio="16:9"
                    fit="contain"
                    alt="Valet Loop operational table with search, filters and status indicators"
                    caption="The design separates information users need to scan from information they need to act on, reducing the effort required to find the next relevant decision."
                  />
                </Reveal>
              </Reveal>

              <Divider />

              <Reveal as="section" id="design-decisions" className="case-study__section">
                <h2 className="ds-text-h3">The decisions behind the interface</h2>
                {DECISIONS.map(({ tag, problem, decision, why, tradeoff }) => (
                  <Card padding="lg" className="case-study__callout" key={tag}>
                    <h4 className="ds-text-label">{tag}</h4>
                    <ul className="case-study__list">
                      <li>
                        <strong>Problem. </strong>
                        {problem}
                      </li>
                      <li>
                        <strong>Decision. </strong>
                        {decision}
                      </li>
                      <li>
                        <strong>Why. </strong>
                        {why}
                      </li>
                      <li>
                        <strong>Trade-off. </strong>
                        {tradeoff}
                      </li>
                    </ul>
                  </Card>
                ))}
              </Reveal>

              <Divider />

              <Reveal as="section" id="responsive" className="case-study__section">
                <h2 className="ds-text-h3">One product logic, different interaction models</h2>
                <p className="ds-text-body">
                  The desktop and mobile experiences share the same underlying service logic, but
                  they do not need to behave identically. Desktop can support broader operational
                  visibility, while mobile needs to prioritize the immediate task and context.
                </p>
                <Reveal>
                  <ImageFrame
                    ratio="16:9"
                    fit="contain"
                    alt="Desktop and mobile versions of the same Valet Loop service context"
                    caption="Desktop vs mobile - the same service context"
                  />
                </Reveal>
                <p className="ds-text-body">
                  I treated responsive design as more than resizing the same interface. The goal
                  was to preserve the user's task and the product logic while adapting the amount
                  of information and interaction required for the context.
                </p>
              </Reveal>

              <Divider />

              <Reveal as="section" id="design-system" className="case-study__section">
                <h2 className="ds-text-h3">Consistency at product scale</h2>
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

              <Reveal as="section" id="collaboration" className="case-study__section">
                <h2 className="ds-text-h3">Designing with the business</h2>
                <p className="ds-text-body">
                  I worked alongside one other designer, in direct, ongoing conversation with the
                  business owner - the primary source of truth for how the operation actually ran.
                  Many UX decisions were connected to permissions and operational rules, so
                  translating that knowledge into structured flows was a core part of the work.
                </p>
                <p className="ds-text-body">
                  My role extended beyond creating interfaces. I worked through workflows, edge
                  cases and role logic, and the design was delivered with complete handover
                  documentation covering flows, screens and role logic for development.
                </p>
              </Reveal>

              <Divider />

              <Reveal as="section" id="constraints" className="case-study__section">
                <h2 className="ds-text-h3">Designing within real product constraints</h2>
                <p className="ds-text-body">
                  A complex enterprise product rarely gives you a blank canvas. The design had to
                  balance user needs with business rules, role permissions and existing workflows.
                </p>
                <ul className="case-study__list">
                  {CONSTRAINTS.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </Reveal>

              <Divider />

              <Reveal as="section" id="outcome" className="case-study__section">
                <h2 className="ds-text-h3">What the design achieved</h2>
                <p className="ds-text-body">
                  The resulting experience established a consistent product language across
                  multiple roles and connected field execution, operational management and
                  client-side resolution within one service ecosystem.
                </p>
              </Reveal>

              <Divider />

              <Reveal as="section" id="reflection" className="case-study__section">
                <h2 className="ds-text-h3">What I took away from the project</h2>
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
                <h3 className="ds-text-label case-study__compare-label">Three takeaways</h3>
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
