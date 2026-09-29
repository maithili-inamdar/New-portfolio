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
import NextProjects from './NextProjects.jsx'
import './CaseStudy.css'

// No Valet Loop visuals exist in the repo yet - ImageFrame renders a
// neutral placeholder block wherever src is omitted. Drop files into
// /images/projects/valet-loop and add src props when they're ready.

const SECTIONS = [
  { id: 'overview', label: 'Overview' },
  { id: 'problem', label: 'The Problem' },
  { id: 'process', label: 'Process' },
  { id: 'ecosystem', label: 'Ecosystem' },
  { id: 'web-portals', label: 'Web Portals' },
  { id: 'mobile-apps', label: 'Mobile Apps' },
  { id: 'deep-dive', label: 'Deep Dive' },
  { id: 'handover', label: 'Handover' },
  { id: 'reflection', label: 'Reflection' },
]

const STATS = [
  { label: 'Web portals', value: '5' },
  { label: 'Mobile apps', value: '4' },
  { label: 'User roles', value: '9+' },
  { label: 'Timeline', value: '5 months' },
]

const PROCESS_STEPS = [
  'Owner conversations',
  'Requirements gathering',
  'Role mapping',
  'User flows',
  'Wireframes',
  'UI design',
  'Developer handover',
]

const ECOSYSTEM = [
  {
    title: 'Valet Loop',
    body: 'The platform owner, sitting above the entire system.',
  },
  {
    title: 'Greenline Services',
    body: 'The service provider (our primary client), running day-to-day operations.',
  },
  {
    title: 'Maple Grove Community',
    body: "One of Greenline's clients, a multi-family property using the service.",
  },
  {
    title: 'Individual residents',
    body: 'End users of the service, some served directly, most through a property.',
  },
]

const WEB_PORTALS = [
  {
    title: 'Super Admin',
    body: 'The platform-level view, sitting above every client account.',
  },
  {
    title: 'System Admin',
    body: 'The operational command center for Greenline Services - managing regional structure, staff, and day-to-day service delivery.',
  },
  {
    title: 'Regional Manager (RM)',
    body: 'Oversight of field operations within a region - staff, service records, and escalations from the field.',
  },
  {
    title: 'HR',
    body: 'One of the broadest modules in the system, covering the full employee lifecycle: leave requests, supply requests, payroll and salaries, attendance, appointments, performance improvement plans (PIPs), inquiries, and employee documents.',
  },
  {
    title: 'Client Admin',
    body: 'The control tower for the client side - giving property owners a single view across every community and property they manage, rather than having to check each one individually.',
  },
]

const MOBILE_APPS = [
  {
    title: 'Valet App',
    body: 'The field-facing core of the product. Valets log service records directly on-site - noting issues, attaching photos, and categorizing what they find - without needing to return to a desk or fill out paperwork later.',
  },
  {
    title: 'Regional Manager App',
    body: 'A mobile counterpart to the web RM portal, for reviewing and acting on field records without being tied to a desktop.',
  },
  {
    title: 'Resident App',
    body: 'For residents receiving the service through their property.',
  },
  {
    title: 'Single User App',
    body: 'For individual residents served directly, outside of a managed property.',
  },
]

const RECORD_CATEGORIES = [
  {
    title: 'Observation',
    body: 'Direct, on-site faults - e.g. trash not properly bagged, a torn trash bag, an unsecured area.',
  },
  {
    title: 'Walkthrough',
    body: "Hazards along the valet's route - e.g. a slippery area, an obstruction.",
  },
  {
    title: 'Light Audit',
    body: 'Facility issues like broken or dim lighting, routed back to the resident or property owner to resolve.',
  },
]

const REPORTING_FLOW = [
  {
    title: 'Log',
    body: 'A valet records the issue on-site in the Valet App, with photos and a category.',
  },
  {
    title: 'Review',
    body: 'A Regional Manager or System Admin approves it as-is, edits details before approving, or rejects it back to the valet.',
  },
  {
    title: 'Route',
    body: 'Approved records reach the relevant Client Admin, sorted by category.',
  },
  {
    title: 'Resolve',
    body: 'The Client Admin assigns the record to a Property Manager for resolution.',
  },
]

const REFLECTIONS = [
  'Designing a permission-heavy system with 9+ roles meant the hardest work happened before any UI - mapping who needed to see what, and why, had to be right before screens could follow.',
  'Working directly with a business owner, rather than through a research team, meant translating operational knowledge into structured flows in real time - a different skill from working off existing research.',
  'Keeping five web portals and four mobile apps visually and structurally consistent, while still tailoring each to a very different context (a desk vs. a driveway), was an ongoing balancing act.',
  'Handing off a fully designed system without staying involved through development is a real constraint of contract work - in hindsight, testing key flows with actual valets or property managers before handover would have added confidence the process didn\'t allow for.',
]

function ValetLoop() {
  return (
    <article className="project-detail valet-loop case-study">
      <Section spacing="lg" className="case-study__hero">
        <Container size="wide">
          <Grid columns={12} gap="lg" className="case-study__hero-grid">
            <GridItem span={6} className="case-study__hero-text">
              <p className="ds-text-label case-study__eyebrow">
                Field Service Management Platform · Web &amp; Mobile
              </p>
              <h1 className="ds-text-h1 case-study__title">
                One connected system for every role in a doorstep service business.
              </h1>
              <p className="ds-text-body-large case-study__intro">
                Rebuilding a field service platform from the ground up - 5 web portals and 4 mobile
                apps for the company, its field staff, and the properties and residents it serves.
              </p>
              <MetaRow
                className="case-study__meta"
                items={[
                  { label: 'Role', value: 'Product / UX / UI Designer (co-designed with one other designer)' },
                  { label: 'Timeline', value: 'Nov 2024 – Mar 2025' },
                  { label: 'Platforms', value: 'Web (5 portals) · Mobile (4 apps)' },
                  { label: 'Status', value: 'Design delivered with full handover; development in progress' },
                ]}
              />
            </GridItem>
            <GridItem span={6} className="case-study__hero-image">
              <Reveal>
                <ImageFrame
                  ratio="4:3"
                  radius="lg"
                  fit="cover"
                  alt="Valet Loop web dashboard alongside a mobile app screen"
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
                  Valet Loop is a field service management platform built for a doorstep valet
                  trash and recycling company serving multi-family property owners. The business
                  model centers on helping property owners turn a required service - waste
                  collection - into a resident amenity and a source of recurring revenue.
                </p>
                <p className="ds-text-body">
                  The platform connects everyone involved in delivering that service: the company
                  running it, the regional teams managing operations, the field staff doing the
                  daily work, and the property managers and residents receiving it.
                </p>
                <div className="case-study__stats">
                  {STATS.map(({ label, value }) => (
                    <div key={label}>
                      <p className="ds-text-label case-study__stat-label">{label}</p>
                      <p className="ds-text-h3 case-study__stat-value">{value}</p>
                    </div>
                  ))}
                </div>
                <p className="ds-text-body">
                  I worked as one of two designers on this project, contributing across the full
                  system - from role architecture and flows through to final UI - and produced the
                  handover documentation used to brief development.
                </p>
              </Reveal>

              <Divider />

              <Reveal as="section" id="problem" className="case-study__section">
                <h2 className="ds-text-h3">The problem</h2>
                <p className="ds-text-body">
                  The client had an earlier version of the product already designed, but the flows
                  didn't hold together. Roles overlapped in ways that created confusion about who
                  could do what, key processes had gaps or dead ends, and the structure didn't
                  reflect how the business actually operated day to day.
                </p>
                <p className="ds-text-body">
                  Rather than patch the existing design, the client brought us in to rebuild the
                  product from the ground up - this time working directly from how the business
                  really functioned, not from assumptions about it.
                </p>
                <Card padding="lg" className="case-study__callout">
                  <h4 className="ds-text-label">The bigger goal</h4>
                  <p className="ds-text-body">
                    The client wasn't just building a tool to manage trash pickup. They were
                    building a platform that could let property owners offer <em>any</em> doorstep
                    service to residents - starting with trash and recycling, with services like
                    pet care and home cleaning planned for the future. The system needed a
                    structure flexible enough to grow, not one hard-wired to a single service type.
                  </p>
                </Card>
              </Reveal>

              <Divider />

              <Reveal as="section" id="process" className="case-study__section">
                <h2 className="ds-text-h3">Process</h2>
                <p className="ds-text-body">
                  We worked in direct, ongoing conversation with the business owner rather than
                  through a formal research phase - this was the primary source of truth for how
                  the business operated.
                </p>
                <p className="ds-text-body-small case-study__source">
                  {PROCESS_STEPS.join(' → ')}
                </p>
                <p className="ds-text-body">
                  Because there was no existing user research or documentation to build from, a
                  large part of the early work was translating the owner's operational knowledge -
                  how regional teams are structured, how field issues get escalated, how clients
                  oversee multiple properties - into a coherent role and permission model before
                  any screens were designed.
                </p>
              </Reveal>

              <Divider />

              <Reveal as="section" id="ecosystem" className="case-study__section">
                <h2 className="ds-text-h3">Understanding the ecosystem</h2>
                <p className="ds-text-body">
                  The hardest design problem wasn't any single screen - it was the structure
                  underneath all of them. The platform serves four distinct groups, each nested
                  inside the next.
                </p>
                <ol className="case-study__list case-study__list--numbered">
                  {ECOSYSTEM.map(({ title, body }) => (
                    <li key={title}>
                      <strong>{title}. </strong>
                      {body}
                    </li>
                  ))}
                </ol>
                <p className="ds-text-body">
                  Within Greenline alone, there are five internal roles (System Admin, Regional
                  Managers, HR, Valets, and Super Admin oversight), each reporting up a defined
                  chain. On the client side, property portfolios are managed through a layered
                  structure of Client Admins, Client Regional Managers, and Client Property
                  Managers - because a single client can own many properties, not just one.
                </p>
                <Reveal>
                  <ImageFrame
                    ratio="16:9"
                    fit="contain"
                    alt="Roles and reporting hierarchy across Valet Loop, Greenline Services, clients, and residents"
                    caption="Roles & reporting structure across the platform"
                  />
                </Reveal>
                <p className="ds-text-body">
                  Getting this map right before designing a single screen was the foundation for
                  everything else: it determined what every portal needed to show, and just as
                  importantly, what it needed to hide.
                </p>
              </Reveal>

              <Divider />

              <Reveal as="section" id="web-portals" className="case-study__section">
                <h2 className="ds-text-h3">Web portals</h2>
                <p className="ds-text-body">
                  Five web portals, each scoped tightly to what that role actually needs to do.
                </p>
                <Card padding="lg" className="case-study__callout">
                  <ul className="case-study__list">
                    {WEB_PORTALS.map(({ title, body }) => (
                      <li key={title}>
                        <strong>{title}. </strong>
                        {body}
                      </li>
                    ))}
                  </ul>
                </Card>
                <Reveal>
                  <ImageFrame
                    ratio="16:9"
                    fit="contain"
                    alt="Valet Loop web portal screens"
                    caption="Web portals"
                  />
                </Reveal>
              </Reveal>

              <Divider />

              <Reveal as="section" id="mobile-apps" className="case-study__section">
                <h2 className="ds-text-h3">Mobile apps</h2>
                <p className="ds-text-body">
                  Four mobile apps, each designed around the physical context of its user -
                  outdoors, on the move, often gloved or one-handed.
                </p>
                <Card padding="lg" className="case-study__callout">
                  <ul className="case-study__list">
                    {MOBILE_APPS.map(({ title, body }) => (
                      <li key={title}>
                        <strong>{title}. </strong>
                        {body}
                      </li>
                    ))}
                  </ul>
                </Card>
                <Reveal>
                  <ImageFrame
                    ratio="16:9"
                    fit="contain"
                    alt="Key Valet Loop mobile app flows"
                    caption="Key mobile flows"
                  />
                </Reveal>
              </Reveal>

              <Divider />

              <Reveal as="section" id="deep-dive" className="case-study__section">
                <h2 className="ds-text-h3">Deep dive: field-to-client reporting</h2>
                <p className="ds-text-body">
                  One flow worth walking through in detail, because it shows how the system turns
                  unstructured field observations into accountable, trackable records. When a valet
                  notices an issue on-site, they log it directly in the app under one of three
                  categories.
                </p>

                <div className="case-study__compare case-study__compare--three">
                  {RECORD_CATEGORIES.map(({ title, body }) => (
                    <div className="case-study__compare-col" key={title}>
                      <p className="ds-text-label case-study__compare-label">{title}</p>
                      <p className="ds-text-body">{body}</p>
                    </div>
                  ))}
                </div>

                <p className="ds-text-body">
                  Every record passes through a review step before it reaches the client. This gate
                  exists to keep the information reaching property owners accurate and consistent,
                  rather than raw and unfiltered.
                </p>

                <h3 className="ds-text-label case-study__compare-label">
                  From field observation to action
                </h3>
                <ol className="case-study__list case-study__list--numbered">
                  {REPORTING_FLOW.map(({ title, body }) => (
                    <li key={title}>
                      <strong>{title}. </strong>
                      {body}
                    </li>
                  ))}
                </ol>
                <Reveal>
                  <ImageFrame
                    ratio="16:9"
                    fit="contain"
                    alt="Flow diagram: Valet App, review, client, Property Manager assignment"
                    caption="Valet App → Review → Client → PM assignment"
                  />
                </Reveal>
              </Reveal>

              <Divider />

              <Reveal as="section" id="handover" className="case-study__section">
                <h2 className="ds-text-h3">Handover</h2>
                <p className="ds-text-body">
                  At the close of the engagement, we produced a complete handover document covering
                  flows, screens, and role logic for development. The project was structured as an
                  independent design engagement - once handover was complete, our involvement
                  ended. Development is ongoing on the client's side.
                </p>
              </Reveal>

              <Divider />

              <Reveal as="section" id="reflection" className="case-study__section">
                <h2 className="ds-text-h3">Reflection</h2>
                <ul className="case-study__list">
                  {REFLECTIONS.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <p className="ds-text-body-small case-study__source">
                  Client and product names in this case study have been anonymized under NDA.
                </p>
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
